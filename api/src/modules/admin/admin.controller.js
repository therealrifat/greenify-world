import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";
import { adminService } from "./admin.service.js";

const dbCatagory = db.collection("categories");
const dbServiceAreas = db.collection("services-area");
const dbUsers = db.collection("user");
const dbPickUpRequest = db.collection("request-pickup");
const dbPaymentRecord = db.collection("payments");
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

const getUsersList = async (req, res) => {
  const users = await adminService.getUsers();
  console.log(users);
  res.send(users);
};

const addCategories = async (req, res) => {
  const categoryBody = req.body;
  console.log(categoryBody);
  const result = await dbCatagory.insertOne(categoryBody);
  res.send(result);
};

const getCategories = async (req, res) => {
  const result = await dbCatagory.find().sort({ createdAt: -1 }).toArray();
  res.send(result);
};
const getSingleCategory = async (req, res) => {
  const id = req.params;
  const query = { _id: new ObjectId(id) };
  console.log(query);
  const result = await dbCatagory.findOne(query);
  res.send(result);
};

const categoryUpdate = async (req, res) => {
  const { id } = req.params;
  const { _id, ...update } = req.body;

  if (Object.keys(update).length === 0) {
    return res.status(400).send({ message: "No fields to update" });
  }

  const result = await dbCatagory.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: update },
    { returnDocument: "after" },
  );

  res.send(result);
};

const categoryDelete = async (req, res) => {
  const { id } = req.params;

  const result = await dbCatagory.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
};

// const categoryStatusUpdate = async (req, res)=>{
//     const { id } = req.params
//     const query = {_id: new ObjectId(id)}

// }

const getServicesArea = async (req, res) => {
  const result = await dbServiceAreas.find().toArray();
  res.send(result);
};

const deleteServiceArea = async (req, res) => {
  const { id } = req.params;
  const query = { _id: new ObjectId(id) };
  const result = await dbServiceAreas.deleteOne(query);
  res.send(result);
};

const addServiceArea = async (req, res) => {
  const body = req.body;
  const result = await dbServiceAreas.insertOne(body);
  res.send(result);
  console.log(result);
};

const updateSeviceArea = async (req, res) => {
  const { id } = req.params;
  const { _id, ...update } = req.body;

  if (Object.keys(update).length === 0) {
    return res.status(400).send({ message: "No fields to update" });
  }

  const result = await dbServiceAreas.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: update },
    { returnDocument: "after" },
  );

  res.send(result);
};

const getOperators = async (req, res) => {
  const operators = { role: "operator" };
  const result = await dbUsers.find(operators).toArray();
  res.send(result);
};
const getActiveOperators = async (req, res) => {
  const operators = { role: "operator", status: "active" };
  const result = await dbUsers
    .find(operators)
    .project({
      _id: 1,
      name: 1,
      phone: 1,
    })
    .toArray();
  res.send(result);
};

const deleteOperator = async (req, res) => {
  const { id } = req.params;
  const result = await dbUsers.deleteOne({ _id: new ObjectId(id) });
  res.send(result);
};

const updateOperator = async (req, res) => {
  const { id } = req.params;
  const { _id, ...update } = req.body;

  if (Object.keys(update).length === 0) {
    return res.status(400).send({ message: "No fields to update" });
  }

  const result = await dbUsers.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: update },
    { returnDocument: "after" },
  );

  res.send(result);
};

const getPickupRequests = async (req, res) => {


  try {
    const { request, search, page, limit } = req.query;
    const requestStatus = normalizeQueryValue(request);
    const searchText = normalizeQueryValue(search)?.trim() ?? "";
    const pageNumber = parsePositiveInt(normalizeQueryValue(page), 1, 100000);
    const pageSize = parsePositiveInt(normalizeQueryValue(limit), 10, 100);

    console.log({ request: requestStatus, search: searchText, page: pageNumber, limit: pageSize });

    const basePipeline = [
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
    console.error("Failed to get pickup requests:", error);
    res.status(500).send({ message: "Failed to get pickup requests" });
  }
};

const getPickupRequestDetails = async (req, res) => {
  const { id } = req.params;
  if (!ObjectId.isValid(id)) {
    return res.status(400).send({ message: "Invalid request id" });
  }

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

const assignOpPickupRequest = async (req, res) => {
  const { id } = req.params;
  const { pickupRequestId, ...assignedOperator } = req.body;

  const result = await dbPickUpRequest.updateOne(
    {
      _id: new ObjectId(id),
    },
    {
      $set: {
        assignedOperator: assignedOperator,
      },
    },
  );

  const notiBody = {
    userId: assignedOperator.operatorId,
    title: "New Pickup Assigned",
    message:
      "A new pickup request has been assigned to you. Please check the request details.",
     timeLabel: new Date(),
    read: false,
    href: `/operator/dashboard/requests`,
  };

  await dbNotifications.insertOne(notiBody);
  res.send(result);
};

const pickupRequestAppRej = async (req, res) => {
  const { id } = req.params;
  const { status, reason } = req.body;

  const nextStatus =
    status === "approve" ? "APPROVED" : status === "reject" ? "REJECTED" : null;

  if (!nextStatus) {
    return res.status(400).send({ message: "Invalid status" });
  }

  const update = { request: nextStatus };

  if (nextStatus === "REJECTED") {
    update.rejectionReason = reason ?? "";
  }

  const result = await dbPickUpRequest.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: update },
    { returnDocument: "after" },
  );

  const finduserId  = await dbPickUpRequest.findOne({_id: new ObjectId(id)})
  console.log("id:",finduserId.customerId)
  const notiBody = {
    userId: finduserId.customerId,
    title: "Request Approved",
    message: "Your pickup request has been approved by the admin.",
    timeLabel: new Date(),
    read: false,
    href: "/dashboard/requests/",
  };


  await dbNotifications.insertOne(notiBody);
  res.send(result);
};

const dashboardStaticNumber = async (req, res) => {
  const requestPipeline = [
    {
      $facet: {
        totals: [
          {
            $group: {
              _id: null,
              totalCollectionRequests: { $sum: 1 },
              pendingRequests: {
                $sum: {
                  $cond: [
                    {
                      $in: [
                        "$request",
                        ["REQUESTED", "APPROVED", "AWAITING_PAYMENT"],
                      ],
                    },
                    1,
                    0,
                  ],
                },
              },
              scheduledPickups: {
                $sum: { $cond: [{ $eq: ["$request", "SCHEDULED"] }, 1, 0] },
              },
              completedRequests: {
                $sum: { $cond: [{ $eq: ["$request", "COMPLETED"] }, 1, 0] },
              },
              totalWasteCollectedKg: {
                $sum: {
                  $ifNull: [
                    "$actualCollectedWeightKg",
                    {
                      $sum: {
                        $map: {
                          input: { $ifNull: ["$items", []] },
                          as: "item",
                          in: { $ifNull: ["$$item.actualWeightKg", 0] },
                        },
                      },
                    },
                  ],
                },
              },
            },
          },
        ],
      },
    },
    { $unwind: { path: "$totals", preserveNullAndEmptyArrays: true } },
    { $replaceRoot: { newRoot: { $ifNull: ["$totals", {}] } } },
  ];

  const recycledPipeline = [
    {
      $group: {
        _id: null,
        totalRecycledWasteKg: {
          $sum: { $ifNull: ["$totalRecycleWeight", 0] },
        },
      },
    },
  ];

  const revenuePipeline = [
    { $match: { paymentStatus: "PAID" } },
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: { $ifNull: ["$paymentAmount", 0] } },
      },
    },
  ];

  const [
    totalCustomers,
    totalOperators,
    requestStats = {},
    recycleStats = {},
    paymentStats = {},
  ] = await Promise.all([
    dbUsers.countDocuments({ role: "customer" }),
    dbUsers.countDocuments({ role: "operator", status: "active" }),
    dbPickUpRequest
      .aggregate(requestPipeline)
      .toArray()
      .then((rows) => rows[0]),
    dbRecycleRecords
      .aggregate(recycledPipeline)
      .toArray()
      .then((rows) => rows[0]),
    dbPaymentRecord
      .aggregate(revenuePipeline)
      .toArray()
      .then((rows) => rows[0]),
  ]);

  res.send({
    totalCustomers,
    totalOperators,
    totalCollectionRequests: requestStats.totalCollectionRequests ?? 0,
    pendingRequests: requestStats.pendingRequests ?? 0, // REQUESTED + APPROVED + AWAITING_PAYMENT
    scheduledPickups: requestStats.scheduledPickups ?? 0, // SCHEDULED
    completedRequests: requestStats.completedRequests ?? 0, // COMPLETED
    totalWasteCollectedKg: requestStats.totalWasteCollectedKg ?? 0,
    totalRecycledWasteKg: recycleStats.totalRecycledWasteKg ?? 0,
    totalRevenue: paymentStats.totalRevenue ?? 0,
  });
};

const dashboardChart = async (req, res) => {
  // Keep these two values fixed for now.
  const monthlyCollectionRequest = [
    { month: "Jul", requests: 24 },
    { month: "Aug", requests: 31 },
    { month: "Sep", requests: 28 },
    { month: "Oct", requests: 36 },
    { month: "Nov", requests: 42 },
    { month: "Dec", requests: 39 },
  ];

  const monthlyRevenue = [
    { month: "Jul", revenue: 42000 },
    { month: "Aug", revenue: 52500 },
    { month: "Sep", revenue: 48900 },
    { month: "Oct", revenue: 64800 },
    { month: "Nov", revenue: 71400 },
    { month: "Dec", revenue: 68400 },
  ];

  const STATUS_ORDER = [
    "REQUESTED",
    "APPROVED",
    "SCHEDULED",
    "COLLECTED",
    "AWAITING_PAYMENT",
    "PAID",
    "COMPLETED",
  ];

  const statusPipeline = [{ $group: { _id: "$request", count: { $sum: 1 } } }];

  const categoryPipeline = [
    { $unwind: "$items" },
    {
      $group: {
        _id: { $ifNull: ["$items.name", "Unknown"] },
        weightKg: { $sum: { $ifNull: ["$items.actualWeightKg", 0] } },
      },
    },
    { $project: { _id: 0, category: "$_id", weightKg: 1 } },
    { $sort: { weightKg: -1 } },
  ];

  const recyclePipeline = [
    {
      $group: {
        _id: null,
        recycledWeightKg: { $sum: { $ifNull: ["$totalRecycleWeight", 0] } },
        nonRecycledWeightKg: {
          $sum: { $ifNull: ["$totalNonRecycleWeight", 0] },
        },
      },
    },
  ];

  const areaPipeline = [
    {
      $group: {
        _id: { $ifNull: ["$areaName", "Unknown area"] },
        collections: { $sum: 1 },
        weightKg: {
          $sum: {
            $ifNull: [
              "$actualCollectedWeightKg",
              {
                $sum: {
                  $map: {
                    input: { $ifNull: ["$items", []] },
                    as: "item",
                    in: { $ifNull: ["$$item.actualWeightKg", 0] },
                  },
                },
              },
            ],
          },
        },
      },
    },
    { $project: { _id: 0, area: "$_id", collections: 1, weightKg: 1 } },
    { $sort: { collections: -1 } },
  ];

  const [
    statusRows,
    wasteCategoryDistribution,
    recycleRows,
    areaCollectionStatistics,
  ] = await Promise.all([
    dbPickUpRequest.aggregate(statusPipeline).toArray(),
    dbPickUpRequest.aggregate(categoryPipeline).toArray(),
    dbRecycleRecords.aggregate(recyclePipeline).toArray(),
    dbPickUpRequest.aggregate(areaPipeline).toArray(),
  ]);

  const statusCountMap = new Map(statusRows.map((row) => [row._id, row.count]));
  const requestStatusDistribution = STATUS_ORDER.map((status) => ({
    status,
    count: statusCountMap.get(status) ?? 0,
  }));

  const recycleStats = recycleRows[0] ?? {};
  const recycledVsNonRecycled = [
    { label: "Recycled", weightKg: recycleStats.recycledWeightKg ?? 0 },
    { label: "Non-Recycled", weightKg: recycleStats.nonRecycledWeightKg ?? 0 },
  ];

  res.send({
    monthlyCollectionRequest,
    monthlyRevenue,
    requestStatusDistribution,
    wasteCategoryDistribution,
    recycledVsNonRecycled,
    areaCollectionStatistics,
  });
};

export default {
  getUsersList,
  addCategories,
  getCategories,
  getSingleCategory,
  categoryUpdate,
  categoryDelete,
  getServicesArea,
  deleteServiceArea,
  addServiceArea,
  updateSeviceArea,
  getOperators,
  deleteOperator,
  updateOperator,
  getPickupRequests,
  getPickupRequestDetails,
  getActiveOperators,
  assignOpPickupRequest,
  pickupRequestAppRej,
  dashboardStaticNumber,
  dashboardChart,
};
