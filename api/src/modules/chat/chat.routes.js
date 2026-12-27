import { Router } from "express";
import { GoogleGenAI } from "@google/genai";

import chatController from "./chat.controller.js";
import { getGeminiKey } from "../../config/env.js";

export const chatRouter = Router();

const { gemini_api_key, gemini_model } = getGeminiKey();
const ai = new GoogleGenAI({ apiKey: gemini_api_key });

chatRouter.post("/", chatController.testApi);

chatRouter.post("/general", async (req, res) => {
  try {
    const message = req.body?.message?.trim();

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const interaction = await ai.interactions.create({
      model: gemini_model,
      input: `You are Greenify Assistant for a waste collection and recycling service. Reply clearly and briefly.\n\nUser: ${message}`,
    });

    const reply = interaction.output_text || "Sorry, I could not generate a reply.";

    return res.json({ reply });
  } catch (error) {
    console.error("chat error:", error);
    return res.status(500).json({ message: "Chat request failed" });
  }
});



