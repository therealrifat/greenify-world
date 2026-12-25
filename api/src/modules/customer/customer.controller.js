import { ObjectId } from "mongodb";
import { db } from "./../../config/db.js";
const requestPickup = db.collection("request-pickup");
const dbCatagory = db.collection("categories");
const dbServiceAreas = db.collection("services-area");

const addRequestPickup = async (req, res) => {
  const requestPickupInfo = req.body;
  const authHeader = req.headers.authorization;
  const result = await db
    .collection("request-pickup")
    .insertOne(requestPickupInfo);
  res.send(result);
  console.log(authHeader);
};

const getRequestPickup = async (req, res) => {
  const { id } = req.params;
  const body = { customerId: id };
  const result = await requestPickup.find(body).toArray();
  res.send(result);
};
const getRequestPickupDetails = async (req, res) => {
  const { reqId } = req.params;

  const query = { _id: new ObjectId(reqId) };
  console.log(query);

  const result = await requestPickup.findOne(query);
  res.send(result);
};

const activeCategories = async (req, res) => {
  const query = { status: "active" };

  const result = await dbCatagory.find(query).toArray();
  res.send(result);
};
const activeAreas = async (req, res) => {
  const query = { status: "active" };
  const result = await dbServiceAreas.find(query).toArray();
  res.send(result);
};

const paymentRequest = async (req, res) => {
  const { requestId, request, payment } = req.body;
  const result = await requestPickup.updateOne(
    {_id: new ObjectId(requestId)},
    {
      $set: {request,payment},
    }

  )
  res.send(result);
};

export default {
  addRequestPickup,
  getRequestPickup,
  getRequestPickupDetails,
  activeCategories,
  activeAreas,
  paymentRequest,
};
