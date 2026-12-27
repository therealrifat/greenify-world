import express from "express";
import { adminRouter } from "../modules/admin/admin.routes.js";
import { custormerRouter } from "../modules/customer/customer.routes.js";
import { operatorRouter } from "../modules/operator/operator.routes.js";
import { publicRouter } from "../modules/public/public.routes.js";
import { chatRouter } from "../modules/chat/chat.routes.js";


const router = express.Router()



router.get('/' , (req, res)=>{
    res.send({"message": "hello world"})
})

router.use("/customer", custormerRouter)
router.use("/admin", adminRouter)
router.use("/operator", operatorRouter)
router.use("/public", publicRouter)
router.use("/chats", chatRouter)



export default router