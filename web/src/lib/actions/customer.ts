import { protectedMutation } from "../core/session-server"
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
  data: { name: string; phone: string },
) => {
  const api = `${BASE_URL}/api/customer/profile/${userId}`;
  const res = await protectedMutation(api, "PATCH", data);

  if (!res.ok) {
    throw new Error("user update Failed");
  }

  return res.json();
};



export const chatwithChatbot = async(data)=>{
 const api = `${BASE_URL}/api/chats/`
 const res = await  protectedMutation(api, "POST", data);
 
  return res.json();
}