import { db } from "../../config/db.js";

const dbCatagory = db.collection("categories");
const dbNotifications = db.collection("notifications");

const activeCategories = async (req, res) => {
  const query = { status: "active" };
  const result = await dbCatagory.find(query).toArray();
  res.send(result);
};


const userNotifications = async (req, res)=>{
  const {id}= req.params
  const query = {userId: id}
  const result = await dbNotifications.find(query).sort({ timeLabel: -1 }).toArray()
  console.log(query)
  res.send(result)
}

export default {
activeCategories,
userNotifications
}