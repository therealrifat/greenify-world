import { Router } from "express";
import customerController from "./customer.controller.js";


 export const custormerRouter = Router()



 custormerRouter.get('/request-pickup', (req, res)=>{
    res.send({mess: "data load"})
 })


 custormerRouter.post('/request-pickup', customerController.addRequestPickup  )