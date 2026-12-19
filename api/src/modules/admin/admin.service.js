import { adminRepository } from "./admin.repository.js"

const getUsers = async()=>{
    const users = await adminRepository.findAll()
    return users
}

export const adminService ={
    getUsers
}