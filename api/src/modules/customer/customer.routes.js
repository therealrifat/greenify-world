import { Router } from "express";
import customerController from "./customer.controller.js";


 export const custormerRouter = Router()



 custormerRouter.get('/request-pickup/:id', customerController.getRequestPickup)

 custormerRouter.get('/request-pickup/details/:reqId', customerController.getRequestPickupDetails)


 custormerRouter.post('/request-pickup', customerController.addRequestPickup)
 custormerRouter.get("/active-categories", customerController.activeCategories)
 custormerRouter.get("/active-areas", customerController.activeAreas)



//  payment update page 
 custormerRouter.patch("/request/payment/:id", customerController.paymentRequest)
 custormerRouter.get("/payment/:id", customerController.allPayments)



 custormerRouter.post("/pay-now",customerController.payNow )
 custormerRouter.post("/success",customerController.success )
 custormerRouter.post("/fail",customerController.fail )
 custormerRouter.post("/cancel",customerController.cancel )
 custormerRouter.get("/profile/:id",customerController.myProfile )
 custormerRouter.patch("/profile/:id",customerController.updateProfile )


 // recycle
 custormerRouter.get("/recycleDetails/:id", customerController.recycleDetails)


