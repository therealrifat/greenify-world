import { adminRepository } from "./admin.repository.js"

const getUsers = async()=>{
    const users = await adminRepository.findAll()
    return users
}

const addCategories = async()=>{
   
}

export const adminService ={
    getUsers,addCategories
}