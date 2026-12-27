import { Router } from "express";
import { GoogleGenAI } from "@google/genai";

import chatController from "./chat.controller.js";
import { db } from "../../config/db.js";
import { getGeminiKey } from "../../config/env.js";

export const chatRouter = Router();

const { gemini_api_key, gemini_model } = getGeminiKey();
const ai = new GoogleGenAI({ apiKey: gemini_api_key });

const PLATFORM_INFO = `
Platform collection process:
1. Customer submits a collection request.
2. Admin reviews the request, confirms area coverage, and assigns an operator.
3. Operator collects the waste on the scheduled date/time and records actual weight.
4. Customer reviews the final fee and pays through the secure payment flow.
5. Waste is sorted and sent for recycling or proper disposal.

How to request a pickup in Greenify World:
1. Sign in and open Dashboard > Request Pickup.
2. Select one or more waste categories.
3. Enter estimated quantity (kg) for each selected category.
4. Enter pickup details: address, service area, pickup date, time slot, and instructions (optional).
5. Review the request and submit it.
6. Track request status from Dashboard > Requests and pay when the collection is ready for payment.

Recycling basics:
- Plastic: sort by type, remove food residue, clean and dry, then shred, melt, and remake into new products.
- Paper: sort clean paper/cardboard, pulp with water, remove ink/contaminants, then press and dry into new paper products.
- Glass: sort by color, remove caps/contaminants, crush into cullet, melt, and mold into new glass items.
- Metal: sort (for example aluminum/steel), clean, shred, melt, and recast into new metal products.

Waste reduction tips:
- Reduce and reuse before recycling.
- Sort waste at the source.
- Rinse and dry containers before pickup.
- Keep food waste out of dry recyclables.
- Keep e-waste and batteries separate from regular trash.
- Compost organic scraps when possible.
`;

async function getActiveCategoriesText() {
  const categories = await db
    .collection("categories")
    .find({ status: "active" })
    .project({ name: 1, description: 1, pricePerKg: 1, acceptedExamples: 1 })
    .toArray();

  if (categories.length === 0) {
    return "No active waste categories are available right now.";
  }

  return categories
    .map((category) => {
      const examples = Array.isArray(category.acceptedExamples)
        ? category.acceptedExamples.filter(Boolean).join(", ")
        : "";
      const price =
        typeof category.pricePerKg === "number" ? `${category.pricePerKg} BDT/kg` : "N/A";
      const description = category.description || "No description provided.";

      return `- ${category.name} (${price}): ${description}${examples ? ` Accepted examples: ${examples}.` : ""}`;
    })
    .join("\n");
}

function buildPrompt(message, categoriesText) {
  return `You are Greenify Assistant for Greenify World, a waste collection and recycling platform.

Your job:
- Explain different waste categories.
- Suggest suitable waste categories based on the user's description.
- Explain how plastic, paper, glass, and metal are recycled.
- Explain which waste types the platform accepts.
- Guide customers through the collection request process.
- Explain the platform's collection process.
- Provide waste reduction tips.
- Answer general recycling-related questions.

Rules:
- Be clear, friendly, and brief.
- Use short paragraphs or numbered lists when helpful.
- Only say a waste type is accepted by the platform if it matches the active categories below.
- When suggesting a category, pick the closest active category and explain why in one short sentence.
- If the item is unclear or may not be accepted, ask one short clarifying question.
- For pickup requests, follow the Greenify World app steps and collection process below.
- If you do not know a local rule, give a practical general answer and suggest checking local guidance.

Accepted active waste categories:
${categoriesText}

${PLATFORM_INFO}

User message: ${message}`;
}

chatRouter.post("/", chatController.testApi);

chatRouter.post("/general", async (req, res) => {
  try {
    const message = req.body?.message?.trim();

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    if (!gemini_api_key || !gemini_model) {
      return res.status(500).json({ message: "Chat service is not configured" });
    }

    const categoriesText = await getActiveCategoriesText();
    const prompt = buildPrompt(message, categoriesText);

    const interaction = await ai.interactions.create({
      model: gemini_model,
      input: prompt,
    });

    const reply =
      interaction.output_text?.trim() ||
      "Sorry, I could not generate a reply. Please try again.";

    return res.json({ reply });
  } catch (error) {
    console.error("chat error:", error);
    return res.status(500).json({ message: "Chat request failed. Please try again." });
  }
});
