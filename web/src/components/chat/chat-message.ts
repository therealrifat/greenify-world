export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

export const CHAT_STORAGE_KEY = "greenify-chat-messages";

export function parseStoredMessages(raw: string | null): ChatMessage[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is ChatMessage =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as ChatMessage).id === "string" &&
        ((item as ChatMessage).role === "user" ||
          (item as ChatMessage).role === "assistant") &&
        typeof (item as ChatMessage).text === "string",
    );
  } catch {
    return [];
  }
}

// Placeholder replies until the chat API is connected.
export function createLocalAssistantReply(text: string): string {
  const lower = text.toLowerCase();

  if (lower.includes("pickup") || lower.includes("collect")) {
    return "You can request a pickup from your dashboard by choosing a waste category, estimated quantity, and pickup details. Our team will review and schedule it.";
  }

  if (
    lower.includes("recycl") ||
    lower.includes("categor") ||
    lower.includes("waste")
  ) {
    return "Browse the Waste Categories page to see what we collect and the collection rate per kilogram for each category.";
  }

  if (
    lower.includes("pay") ||
    lower.includes("invoice") ||
    lower.includes("fee")
  ) {
    return "Once your collection is recorded, you can view the final fee and pay from your request details or the Payments page.";
  }

  return "Thanks for your message! Live chat support will be connected here soon.";
}
