import { Router } from "express";
import adminController from "./admin.controller.js";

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
// adminRouter.patch('/category-status/:id', adminController.categoryStatusUpdate)
