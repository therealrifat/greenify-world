import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";

const dbPickUpRequest = db.collection("request-pickup");
const dbRecycleRecords = db.collection("recycleRecords");
const dbNotifications = db.collection("notifications");

const VALID_PICKUP_REQUEST_STATUSES = new Set([
  "REQUESTED",
  "APPROVED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
  "REJECTED",
]);

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeQueryValue(value) {
  return Array.isArray(value) ? value[0] : value;
}

function parsePositiveInt(value, fallback, max) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback;
  return Math.min(Math.floor(parsed), max);
}

const getPickupRequest = async (req, res) => {
  try {
    const { request, search, page, limit } = req.query;
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).send({ message: "Invalid operator id" });
    }

    const requestStatus = normalizeQueryValue(request);
    const searchText = normalizeQueryValue(search)?.trim() ?? "";
    const pageNumber = parsePositiveInt(normalizeQueryValue(page), 1, 100000);
    const pageSize = parsePositiveInt(normalizeQueryValue(limit), 10, 100);

    console.log({ operatorId: id, request: requestStatus, search: searchText, page: pageNumber, limit: pageSize });

    const basePipeline = [
      {
        $match: {
          "assignedOperator.operatorId": id,
        },
      },
      ...(requestStatus &&
      requestStatus !== "all" &&
      VALID_PICKUP_REQUEST_STATUSES.has(requestStatus)
        ? [{ $match: { request: requestStatus } }]
        : []),
      {
        $set: {
          customerId: {
            $toObjectId: "$customerId",
          },
        },
      },
      {
        $lookup: {
          from: "user",
          localField: "customerId",
          foreignField: "_id",
          as: "customer",
        },
      },
      {
        $unwind: "$customer",
      },
      {
        $set: {
          customerName: "$customer.name",
        },
      },
      {
        $unset: ["customerId", "customer"],
      },
    ];

    const escapedSearch = searchText ? escapeRegex(searchText) : "";
    if (escapedSearch) {
      basePipeline.push({
        $match: {
          $or: [
            { customerName: { $regex: escapedSearch, $options: "i" } },
            { requestNumber: { $regex: escapedSearch, $options: "i" } },
            {
              $expr: {
                $regexMatch: {
                  input: { $toString: "$_id" },
                  regex: escapedSearch,
                  options: "i",
                },
              },
            },
            {
              $expr: {
                $regexMatch: {
                  input: { $substrBytes: [{ $toString: "$_id" }, 18, 6] },
                  regex: escapedSearch,
                  options: "i",
                },
              },
            },
          ],
        },
      });
    }

    const pipeline = [
      ...basePipeline,
      {
        $facet: {
          data: [
            { $sort: { createdAt: -1, _id: -1 } },
            { $skip: (pageNumber - 1) * pageSize },
            { $limit: pageSize },
          ],
          totalCount: [{ $count: "count" }],
        },
      },
    ];

    const [facet] = await dbPickUpRequest.aggregate(pipeline).toArray();
    const data = facet?.data ?? [];
    const total = facet?.totalCount?.[0]?.count ?? 0;

    res.send({
      data,
      total,
      page: pageNumber,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    });
  } catch (error) {
    console.error("Failed to get operator pickup requests:", error);
    res.status(500).send({ message: "Failed to get pickup requests" });
  }
};

const getPickupRequestDetails = async (req, res) => {
  const { id } = req.params;

  const pipeline = [
    {
      $match: {
        _id: new ObjectId(id),
      },
    },
    {
      $set: {
        customerId: {
          $toObjectId: "$customerId",
        },
      },
    },
    {
      $lookup: {
        from: "user",
        localField: "customerId",
        foreignField: "_id",
        as: "customer",
      },
    },
    {
      $unwind: "$customer",
    },
    {
      $set: {
        customerName: "$customer.name",
      },
    },
    {
      $unset: ["customerId", "customer"],
    },
  ];

  const result = await dbPickUpRequest.aggregate(pipeline).toArray();

  res.send(result);
};

const updatePickupDate = async (req, res) => {
  const { id } = req.params;
  const { requestId, ...others } = req.body;

  const result = await dbPickUpRequest.findOneAndUpdate(
    { _id: new ObjectId(id) },
    {
      $set: others,
    },
    {
      returnDocument: "after",
    },
  );
  const finduserId = await dbPickUpRequest.findOne({ _id: new ObjectId(id) });

  const notiBody = {
    userId: finduserId.customerId,
    title: "Pickup Scheduled",
    message: "Your waste collection has been scheduled for tomorrow.",
    timeLabel: new Date(),
    read: false,
    href: "/dashboard/requests/",
  };
  await dbNotifications.insertOne(notiBody);
  res.send(result);
};

const updateActualWeight = async (req, res) => {
  try {
    const { requestId, items, finalCollectionFee } = req.body;

    for (const item of items) {
      await dbPickUpRequest.updateOne(
        {
          _id: new ObjectId(requestId),
          request: "SCHEDULED",
        },
        {
          $set: {
            "items.$[elem].actualWeightKg": item.actualWeightKg,
          },
        },
        {
          arrayFilters: [{ "elem.categoryId": item.categoryId }],
        },
      );
    }

    const result = await dbPickUpRequest.findOneAndUpdate(
      {
        _id: new ObjectId(requestId),
        request: "SCHEDULED",
      },
      {
        $set: {
          finalCollectionFee,
          request: "COLLECTED",
        },
      },
      {
        returnDocument: "after",
      },
    );

    if (!result) {
      return res.status(404).send({
        success: false,
        message: "Request not found or already collected",
      });
    }

    res.send({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

const createInvoice = async (req, res) => {
  const { requestId, ...request } = req.body;

  const result = await dbPickUpRequest.updateOne(
    { _id: new ObjectId(requestId) },
    {
      $set: request,
    },
  );

  const finduserId = await dbPickUpRequest.findOne({
    _id: new ObjectId(requestId),
  });

  const notiBody = {
    userId: finduserId.customerId,
    title: "Payment Awaiting",
    message:
      "Your waste collection is complete. Please complete the payment for your pickup request.",
    timeLabel: new Date(),
    read: false,
    href: "/dashboard/requests/",
  };
  await dbNotifications.insertOne(notiBody);
  res.send(result);
};

const recycleRecord = async (req, res) => {
  const { id } = req.params;

  const pipeline = [
    {
      $match: {
        "assignedOperator.operatorId": id,
        payment: "PAID",
      },
    },
    {
      $set: {
        customerId: {
          $toObjectId: "$customerId",
        },
      },
    },
    {
      $lookup: {
        from: "user",
        localField: "customerId",
        foreignField: "_id",
        as: "customer",
      },
    },
    {
      $project: {
        _id: 1,
        customerName: {
          $ifNull: [
            { $arrayElemAt: ["$customer.name", 0] },
            "Unknown customer",
          ],
        },
        actualTotalWeight: {
          $sum: "$items.actualWeightKg",
        },
        items: {
          $map: {
            input: "$items",
            as: "item",
            in: {
              categoryId: "$$item.categoryId",
              name: "$$item.name",
              actualWeightKg: {
                $ifNull: ["$$item.actualWeightKg", 0],
              },
            },
          },
        },
      },
    },
  ];

  const result = await dbPickUpRequest.aggregate(pipeline).toArray();

  res.send(result);
};

const recycleRecordPost = async (req, res) => {
  try {
    const operatorId = req.params.id;
    const {
      _id: requestId,
      loggedUserId,
      totalRecycleWeight,
      totalNonRecycleWeight,
      recyclingCenter,
      recyclingNote,
      processingStatus,
      request,
    } = req.body;

    if (!ObjectId.isValid(requestId)) {
      return res
        .status(400)
        .send({ success: false, message: "Invalid request id" });
    }

    if (!["PENDING", "PROCESSED"].includes(processingStatus)) {
      return res
        .status(400)
        .send({ success: false, message: "Invalid processing status" });
    }

    const id = new ObjectId(requestId);
    const requestUpdated = processingStatus === "PROCESSED";

    if (requestUpdated) {
      const updatedRequest = await dbPickUpRequest.findOneAndUpdate(
        { _id: id },
        { $set: { request: "COMPLETED" } },
        { returnDocument: "after" },
      );

      if (!updatedRequest) {
        return res.status(404).send({
          success: false,
          message: "Pickup request not found",
        });
      }
    }

    const recycleResult = await dbRecycleRecords.updateOne(
      { _id: id },
      {
        $set: {
          loggedUserId: loggedUserId || operatorId,
          totalRecycleWeight,
          totalNonRecycleWeight,
          recyclingCenter: recyclingCenter ?? null,
          recyclingNote: recyclingNote ?? "",
          processingStatus,
          request,
        },
      },
      { upsert: true },
    );



    const finduserId = await dbPickUpRequest.findOne({
      _id: new ObjectId(requestId),
    });

    const notiBody = {
      userId: finduserId.customerId,
      title: "Recycling Completed",
      message: "Your collected waste has been successfully recycled.",
      timeLabel: new Date(),
      read: false,
      href: "/dashboard/requests/",
    };
    await dbNotifications.insertOne(notiBody);

    res.send({ success: true, recycleResult, requestUpdated });
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
};

export default {
  getPickupRequest,
  getPickupRequestDetails,
  updatePickupDate,
  updateActualWeight,
  createInvoice,
  recycleRecord,
  recycleRecordPost,
};
