import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";
import { adminService } from "./admin.service.js";

const dbCatagory = db.collection("categories");
const dbServiceAreas = db.collection("services-area");
const dbUsers = db.collection("user");
const dbPickUpRequest = db.collection("request-pickup");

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
  const result = await dbCatagory.find().toArray();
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
  const pipeline = [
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

  res.send(result);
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
};
