import { adminService } from "./admin.service.js"


const getUsersList = async (req, res)=>{
    const users = await adminService.getUsers()
    console.log(users)
    res.send(users)
}

export default {getUsersList}