import { ObjectId } from "mongodb";
import { db } from "../config/db.js";

const sessions = db.collection("session");
const dbUsers = db.collection("user");

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(authHeader)


  if (!authHeader) {
    res.send({ status: 401, message: "Unathorizations" });
    return;
  }

  const token = authHeader.split(" ")[1];

  console.log(token);
  if (!token) {
    res.send({ status: 401, message: "Unathorizations" });
    return;
  }

  const query = { token };
  const session = await sessions.findOne(query);
  if (!session) {
    res.send({ status: 401, message: "Unathorizations" });
    return;
  }

  

   const userId = session.userId;

  const userQuery = { _id: new ObjectId(userId) };
  const user = await dbUsers.findOne(userQuery);
  if (!user) {
    res.send({ status: 401, message: "Unathorizations" });
    return;
  }

  req.user = user;

  next();
};

export default verifyToken;
