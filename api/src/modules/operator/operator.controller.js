import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";

const dbPickUpRequest = db.collection("request-pickup");

const getPickupRequest = async (req, res) => {
  const { id } = req.params;
  const pipeline = [
    {
      $match: {
        "assignedOperator.operatorId": id,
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
  console.log(result);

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
          arrayFilters: [
            { "elem.categoryId": item.categoryId },
          ],
        }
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
      }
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


const createInvoice = async (req, res)=>{
  const {requestId, ...request} = req.body


  const result = await dbPickUpRequest.updateOne({ _id: new ObjectId(requestId) },
    {
      $set: request,
    },)
    res.send(result)
}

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

export default {
  getPickupRequest,
  getPickupRequestDetails,
  updatePickupDate,
  updateActualWeight,
  createInvoice,
  recycleRecord
};
