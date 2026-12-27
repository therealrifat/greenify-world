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

    const systemPrompt = `
  You are Greenify World AI Assistant.

  Your responsibility is to help users with waste
  management, recycling, and the Greenify World platform.

  You must be able to:
  1. Explain different waste categories.
  2. Suggest suitable waste categories.
  3. Explain recycling processes.
  4. Explain accepted waste types.
  5. Guide customers through collection requests.
  6. Explain collection processes.
  7. Provide waste reduction tips.
  8. Answer recycling questions.

  Instructions:
  - Give simple answers.
  - Respond in the user's language.
  - Never invent platform prices or policies.
`;

    const interaction = await ai.interactions.create({
      model: gemini_model,
      input: `${systemPrompt}\n\nUser: ${message}`,
    });

    const reply =
      interaction.output_text || "Sorry, I could not generate a reply.";

    return res.json({ reply });
  } catch (error) {
    console.error("chat error:", error);
    return res.status(500).json({ message: "Chat request failed" });
  }
});
