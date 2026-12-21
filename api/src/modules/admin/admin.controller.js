import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";
import { adminService } from "./admin.service.js";

const dbCatagory = db.collection("categories");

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

export default {
  getUsersList,
  addCategories,
  getCategories,
  getSingleCategory,
};
