import { db } from "../../config/db.js"
import { adminService } from "./admin.service.js"

const dbCatagory = db.collection("categories")
const getUsersList = async (req, res)=>{
    const users = await adminService.getUsers()
    console.log(users)
    res.send(users)
}

const addCategories = async (req, res)=>{
    const categoryBody = req.body
    console.log(categoryBody)
    const result = await dbCatagory.insertOne(categoryBody)
    res.send(result)
}


export default {getUsersList, addCategories}