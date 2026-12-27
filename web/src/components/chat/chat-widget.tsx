"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { Loader2, MessageCircle, SendHorizontal, Trash2, X } from "lucide-react";
import { cn } from "cn";

import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { chatwithChatbot } from "@/lib/actions/customer";
import {
  CHAT_STORAGE_KEY,
  parseStoredMessages,
  type ChatMessage,
} from "./chat-message";

const QUICK_PROMPTS = [
  "How do I request a pickup?",
  "What waste can I recycle?",
  "How do I pay for a collection?",
];

function createMessage(role: ChatMessage["role"], text: string): ChatMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    text,
  };
}

// The panel starts closed, so stored messages are not rendered during hydration.
function readStoredMessages(): ChatMessage[] {
  if (typeof window === "undefined") return [];
  try {
    return parseStoredMessages(window.localStorage.getItem(CHAT_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(readStoredMessages);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Storage unavailable; keep an in-memory conversation.
    }
  }, [messages]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ block: "end" });
  }, [open, messages]);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const userMessage = createMessage("user", trimmed);
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setIsSending(true);
    inputRef.current?.focus();

    try {
      const data = await chatwithChatbot({ message: trimmed });
      console.log("chat response (browser):", data);

      const reply =
        typeof data?.reply === "string"
          ? data.reply
          : typeof data?.mess === "string"
            ? data.mess
            : typeof data?.message === "string"
              ? data.message
              : "No reply received from the server. Please try again.";

      setMessages((current) => [...current, createMessage("assistant", reply)]);
    } catch (error) {
      console.error("chat request failed:", error);
      const message =
        error instanceof Error && error.message
          ? error.message
          : "Could not reach the chat server. Please try again.";
      setMessages((current) => [
        ...current,
        createMessage("assistant", `Sorry, ${message}.`),
      ]);
    } finally {
      setIsSending(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(draft);
  };

  const handleComposerKeyDown = (
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!isSending) void sendMessage(draft);
    }
  };

  const handleClear = () => {
    if (isSending) return;
    setMessages([]);
    setDraft("");
    try {
      window.localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // Storage unavailable; state is already cleared.
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-5 sm:bottom-5">
      {open && (
        <section
          id="greenify-chat-panel"
          aria-label="Greenify chat"
          className="flex h-[min(30rem,calc(100dvh-10.5rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-emerald-950/10 bg-card shadow-2xl shadow-emerald-950/20"
        >
          <header className="flex items-center gap-3 border-b bg-linear-to-r from-emerald-950 to-emerald-800 px-4 py-3 text-white">
            <BrandLogo className="size-9 rounded-lg bg-white/95 p-1" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                Greenify Assistant
              </p>
              <p className="truncate text-xs text-emerald-100/75">
                Ask us about pickups, categories, or payments
              </p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                disabled={isSending}
                aria-label="Clear chat"
                title="Clear chat"
                className="rounded-lg p-1.5 text-emerald-100/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 className="size-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-emerald-100/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300"
            >
              <X className="size-4" />
            </button>
          </header>

          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="flex-1 space-y-3 overflow-y-auto bg-emerald-50/30 px-4 py-4"
          >
            {messages.length === 0 ? (
              <div className="space-y-3">
                <ChatBubble
                  role="assistant"
                  text="Hi! I'm the Greenify Assistant. How can I help you with your waste collection today?"
                />
                <div className="flex flex-wrap gap-2 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      disabled={isSending}
                      className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-medium text-emerald-800 transition-colors hover:border-emerald-400 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <ChatBubble
                  key={message.id}
                  role={message.role}
                  text={message.text}
                />
              ))
            )}
            {isSending && <TypingBubble />}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-2 border-t bg-card p-3"
          >
            <Textarea
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder="Type your message..."
              aria-label="Message"
              rows={1}
              disabled={isSending}
              className="min-h-10 max-h-28 flex-1 resize-none py-2"
            />
            <Button
              type="submit"
              size="icon-lg"
              disabled={!draft.trim() || isSending}
              aria-label={isSending ? "Sending message" : "Send message"}
              className="shrink-0 rounded-xl"
            >
              {isSending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <SendHorizontal className="size-4" />
              )}
            </Button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        aria-controls={open ? "greenify-chat-panel" : undefined}
        className="flex size-14 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-600 text-white shadow-xl shadow-emerald-950/25 transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-emerald-400 motion-reduce:transition-none"
      >
        {open ? (
          <X className="size-6" />
        ) : (
          <MessageCircle className="size-6" />
        )}
      </button>
    </div>
  );
}

function ChatBubble({
  role,
  text,
}: {
  role: ChatMessage["role"];
  text: string;
}) {
  const isUser = role === "user";

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 whitespace-pre-wrap break-words shadow-sm",
          isUser
            ? "rounded-br-sm bg-emerald-700 text-white"
            : "rounded-bl-sm border border-emerald-100 bg-white text-foreground",
        )}
      >
        {text}
      </div>
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex justify-start" aria-live="polite">
      <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-emerald-100 bg-white px-3.5 py-2.5 text-sm text-muted-foreground shadow-sm">
        <Loader2 className="size-4 animate-spin text-emerald-700" />
        <span>Greenify Assistant is typing...</span>
      </div>
    </div>
  );
}
