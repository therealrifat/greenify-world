import { Router } from "express";

import chatController from "./chat.controller.js"
import { GoogleGenAI } from "@google/genai";
import { getGeminiKey } from "../../config/env.js";

export const chatRouter = Router()

const ai = new GoogleGenAI({apiKey: getGeminiKey.gemini_api_key});


chatRouter.post('/', chatController.testApi)
chatRouter.get("/general", async (req,res)=>{

    const interaction = await ai.interactions.create({
        model: process.env.GEMINI_AI_MODEL,
        input : "hello, how are you?"
    })

    console.log(interaction.output_text)
    res.send({mess: interaction.output_text})
})



