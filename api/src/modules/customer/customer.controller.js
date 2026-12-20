import { db } from "./../../config/db.js";
const requestPickup = db.collection("request-pickup")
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
  res.send(result)
};

export default { addRequestPickup, getRequestPickup };
