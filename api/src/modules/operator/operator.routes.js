import { Router } from "express";
import operatorController from "./operator.controller.js";


export const operatorRouter = Router()

operatorRouter.get('/', (req, res)=>{
    res.send({mess: "you are not ready for this "})
})


operatorRouter.get("/pickup-request/:id", operatorController.getPickupRequest)
operatorRouter.get("/pickup-request/:id/details", operatorController.getPickupRequestDetails)
operatorRouter.patch("/pickup-date/:id", operatorController.updatePickupDate)
operatorRouter.patch("/updateActualWeight/:id", operatorController.updateActualWeight)
operatorRouter.patch("/createInvoice/:id", operatorController.createInvoice)
operatorRouter.get("/recycle-record/:id", operatorController.recycleRecord)
operatorRouter.post("/recycle-record/:id", operatorController.recycleRecordPost)
