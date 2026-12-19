import { Router } from "express";

 export const custormerRouter = Router()



 custormerRouter.get('/request-pickup', (req, res)=>{
    res.send({mess: "data load"})
 })


 custormerRouter.post('/request-pickup', (req, res)=>{
    
 })