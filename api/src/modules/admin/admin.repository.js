import { db } from "../../config/db.js"


const findAll = async ()=>{
     const result = await db.collection("user").find().toArray()
     return result
}


export const adminRepository ={
    findAll
}