"use server";
import { protectedMutation } from "../core/api-client"
import type { PickupRequestPayload } from "@/type/customer"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const addRequestPickup = async (data: PickupRequestPayload) => {
  const api = `${BASE_URL}/api/customer/request-pickup`;
  const res = await protectedMutation(api, "POST", data);

  if (!res.ok) {
    throw new Error("Failed to submit pickup request");
  }

  return res.json();
};
type PaymentRequestPayload = {
  requestId: string;
  request: string;
  payment: string;
};

export const paymentRequest = async (data: PaymentRequestPayload) => {
  const api = `${BASE_URL}/api/customer/request/payment/${data.requestId}`;
  const res = await protectedMutation(api, "PATCH", data);

  if (!res.ok) {
    throw new Error("Payment Failed");
  }

  return res.json();
};
export const profileUpdate = async (
  userId: string,
  data: { name?: string; phone?: string; image?: string | null },
) => {
  const api = `${BASE_URL}/api/customer/profile/${userId}`;
  const res = await protectedMutation(api, "PATCH", data);

  if (!res.ok) {
    throw new Error("user update Failed");
  }

  return res.json();
};



export type ChatbotResponse = {
  reply?: string;
  mess?: string;
  message?: string;
};

export const chatwithChatbot = async (data: { message: string }) => {
  const api = `${BASE_URL}/api/chats/general`;
  const res = await protectedMutation(api, "POST", data);
  const json = (await res.json().catch(() => null)) as ChatbotResponse | null;

  if (!res.ok) {
    throw new Error(json?.message || "Chat request failed");
  }

  console.log("chatbot api response:", json);
  return json ?? {};
};