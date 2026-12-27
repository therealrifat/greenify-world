export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

export type ChatApiResponse = {
  reply?: string;
  mess?: string;
  message?: string;
};

export const CHAT_STORAGE_KEY = "greenify-chat-messages";

export const WELCOME_MESSAGE =
  "Hi! I'm the Greenify Assistant. I can help with waste categories, pickup requests, recycling, and waste reduction tips.";

export const QUICK_PROMPTS = [
  "Which waste categories do you accept?",
  "How do I request a pickup?",
  "How is plastic recycled?",
  "Give me waste reduction tips.",
];

export function createChatMessage(
  role: ChatMessage["role"],
  text: string,
): ChatMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    text,
  };
}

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

export function getReplyFromResponse(
  data: ChatApiResponse | null | undefined,
): string {
  if (typeof data?.reply === "string" && data.reply.trim()) return data.reply;
  if (typeof data?.mess === "string" && data.mess.trim()) return data.mess;
  if (typeof data?.message === "string" && data.message.trim()) {
    return data.message;
  }

  return "No reply received from the server. Please try again.";
}

export function getChatErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return `Sorry, ${error.message}`;
  }

  return "Sorry, could not reach the chat server. Please try again.";
}
