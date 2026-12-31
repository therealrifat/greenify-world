import { Router } from "express";
import adminController from "./admin.controller.js";
import verifyToken from "../../middleware/verifyToken.js";
import verifyAdmin from "../../middleware/verifyAdmin.js";
import verifyCustomer from './../../middleware/verfyCustomer.js';


export const adminRouter = Router()


adminRouter.get('/users',verifyToken, verifyAdmin, adminController.getUsersList)
adminRouter.post('/categories',verifyToken, verifyAdmin, adminController.addCategories)
adminRouter.get('/categories', verifyToken, verifyAdmin, adminController.getCategories)
adminRouter.get('/category/:id',verifyToken, verifyAdmin, adminController.getSingleCategory)
adminRouter.patch('/category/:id',verifyToken, verifyAdmin,  adminController.categoryUpdate)
adminRouter.delete('/category/:id', verifyToken, verifyAdmin, adminController.categoryDelete)
adminRouter.get("/service-area",verifyToken, verifyAdmin, adminController.getServicesArea)
adminRouter.delete("/service-area/:id",verifyToken, verifyAdmin, adminController.deleteServiceArea)
adminRouter.post("/service-area/",verifyToken, verifyAdmin, adminController.addServiceArea)
adminRouter.patch("/service-area/:id",verifyToken, verifyAdmin, adminController.updateSeviceArea)

// operator 
adminRouter.get("/operators/", verifyToken, verifyAdmin, adminController.getOperators)
adminRouter.get("/active-operators/", verifyToken, verifyAdmin, adminController.getActiveOperators)
adminRouter.delete("/operators/:id", verifyAdmin, verifyAdmin, adminController.deleteOperator)
adminRouter.patch("/operators/:id", verifyToken, verifyAdmin, adminController.updateOperator)



// request 

adminRouter.get("/pickup-requests/", verifyToken, verifyAdmin,adminController.getPickupRequests)
adminRouter.get("/pickup-request/:id",verifyToken, verifyAdmin, adminController.getPickupRequestDetails)
adminRouter.patch("/pickup-request/op-assign/:id",verifyToken ,verifyAdmin, adminController.assignOpPickupRequest)
adminRouter.patch("/pickup-request/status/:id", verifyToken ,verifyAdmin,adminController.pickupRequestAppRej)



//dashboard

adminRouter.get("/dashboard/number", verifyToken,verifyAdmin, adminController.dashboardStaticNumber)
adminRouter.get("/dashboard/charts",verifyToken,verifyAdmin, adminController.dashboardChart)