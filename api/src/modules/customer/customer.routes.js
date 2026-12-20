import { Router } from "express";
import customerController from "./customer.controller.js";


 export const custormerRouter = Router()



 custormerRouter.get('/request-pickup/:id', customerController.getRequestPickup)


 custormerRouter.post('/request-pickup', customerController.addRequestPickup  )