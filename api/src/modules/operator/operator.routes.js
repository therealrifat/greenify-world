import { Router } from "express";
import operatorController from "./operator.controller.js";
import verifyToken from "../../middleware/verifyToken.js";
import verifyOperator from "../../middleware/verifyOperator.js";
import verifyAdmin from './../../middleware/verifyAdmin.js';


export const operatorRouter = Router()

operatorRouter.get('/', (req, res)=>{
    res.send({mess: "you are not ready for this "})
})


operatorRouter.get("/pickup-request/:id", verifyToken,verifyOperator, operatorController.getPickupRequest)
operatorRouter.get("/pickup-request/:id/details", verifyToken,verifyOperator, operatorController.getPickupRequestDetails)
operatorRouter.patch("/pickup-date/:id", verifyToken,verifyOperator,operatorController.updatePickupDate)
operatorRouter.patch("/updateActualWeight/:id",verifyToken,verifyOperator, operatorController.updateActualWeight)
operatorRouter.patch("/createInvoice/:id", verifyToken, verifyOperator, operatorController.createInvoice)
operatorRouter.get("/recycle-record/:id", verifyToken, verifyOperator, operatorController.recycleRecord)
operatorRouter.post("/recycle-record/:id", verifyToken, verifyOperator, operatorController.recycleRecordPost)
