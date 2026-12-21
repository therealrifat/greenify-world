import { db } from "../../config/db.js"


const findAll = async ()=>{
     const result = await db.collection("user").find().toArray()
     return result
}


const addCategory = async ()=>{
   
}

export const adminRepository ={
    findAll
}