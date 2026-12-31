import { Router } from "express";
import adminController from "./admin.controller.js";
import verifyToken from "../../middleware/verifyToken.js";

export const adminRouter = Router()


adminRouter.get('/users', adminController.getUsersList)
adminRouter.post('/categories', adminController.addCategories)
adminRouter.get('/categories', adminController.getCategories)
adminRouter.get('/category/:id', adminController.getSingleCategory)
adminRouter.patch('/category/:id', adminController.categoryUpdate)
adminRouter.delete('/category/:id', adminController.categoryDelete)
adminRouter.get("/service-area", adminController.getServicesArea)
adminRouter.delete("/service-area/:id", adminController.deleteServiceArea)
adminRouter.post("/service-area/", adminController.addServiceArea)
adminRouter.patch("/service-area/:id", adminController.updateSeviceArea)

// operator 
adminRouter.get("/operators/", adminController.getOperators)
adminRouter.get("/active-operators/", adminController.getActiveOperators)
adminRouter.delete("/operators/:id", adminController.deleteOperator)
adminRouter.patch("/operators/:id", adminController.updateOperator)



// request 

adminRouter.get("/pickup-requests/", verifyToken, adminController.getPickupRequests)
adminRouter.get("/pickup-request/:id", adminController.getPickupRequestDetails)
adminRouter.patch("/pickup-request/op-assign/:id", adminController.assignOpPickupRequest)
adminRouter.patch("/pickup-request/status/:id", adminController.pickupRequestAppRej)



//dashboard

adminRouter.get("/dashboard/number", adminController.dashboardStaticNumber)
adminRouter.get("/dashboard/charts", adminController.dashboardChart)