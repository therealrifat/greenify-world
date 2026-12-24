import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";

const dbPickUpRequest = db.collection("request-pickup");
const dbUsers = db.collection("user");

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
  const result = await dbPickUpRequest
    .aggregate(pipeline)
    .toArray();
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
      $set: others
    },
    {
      returnDocument: "after"
    }
  );
  console.log(result)

  res.send(result);
};



export default {
  getPickupRequest,
  getPickupRequestDetails,
  updatePickupDate
};
