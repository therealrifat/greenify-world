import { db } from "../../config/db.js";

const dbCatagory = db.collection("categories");

const activeCategories = async (req, res) => {
  const query = { status: "active" };
  const result = await dbCatagory.find(query).toArray();
  res.send(result);
};


export default {
activeCategories
}