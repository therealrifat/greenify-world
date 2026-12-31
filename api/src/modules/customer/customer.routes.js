import { Router } from "express";
import customerController from "./customer.controller.js";
import verifyToken from "../../middleware/verifyToken.js";
import verifyCustomer from './../../middleware/verfyCustomer.js';
import verifyAdmin from './../../middleware/verifyAdmin.js';


 export const custormerRouter = Router()



 custormerRouter.get('/request-pickup/:id',verifyToken, verifyCustomer, customerController.getRequestPickup)

 custormerRouter.get('/request-pickup/details/:reqId',verifyToken, verifyCustomer,customerController.getRequestPickupDetails)


 custormerRouter.post('/request-pickup', verifyToken, verifyCustomer, customerController.addRequestPickup)
 custormerRouter.get("/active-categories", verifyToken, verifyCustomer, customerController.activeCategories)
 custormerRouter.get("/active-areas",verifyToken, verifyCustomer, customerController.activeAreas)



//  payment update page 
 custormerRouter.patch("/request/payment/:id", verifyToken, verifyCustomer, customerController.paymentRequest)
 custormerRouter.get("/payment/:id", verifyToken, verifyCustomer, customerController.allPayments)



 custormerRouter.post("/pay-now",verifyToken, verifyCustomer, customerController.payNow )
 custormerRouter.post("/success", verifyToken, verifyCustomer, customerController.success )
 custormerRouter.post("/fail",customerController.fail )
 custormerRouter.post("/cancel",customerController.cancel )
 custormerRouter.get("/profile/:id",verifyToken ,customerController.myProfile )
 custormerRouter.patch("/profile/:id",verifyToken,customerController.updateProfile )


 // recycle
 custormerRouter.get("/recycleDetails/:id", customerController.recycleDetails)


