import express from "express";
import { adminRouter } from "../modules/admin/admin.routes.js";
import { custormerRouter } from "../modules/customer/customer.routes.js";


const router = express.Router()



router.get('/' , (req, res)=>{
    res.send({"message": "hello world"})
})

router.use("/customer", custormerRouter)

router.use("/admin", adminRouter)



export default router