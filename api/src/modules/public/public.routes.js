import { Router } from "express";
import publicController from "./public.controller.js";

 export const publicRouter = Router()

publicRouter.get('/', (req, res)=>{
    res.send({mess:"this is public api" })
} )


publicRouter.get('/active-categories', publicController.activeCategories)
publicRouter.get('/notifications/:id', publicController.userNotifications)