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
export const paymentRequest = async (data) => {
  const api = `${BASE_URL}/api/customer/request/payment/${data.requestId}`;
  const res = await protectedMutation(api, "PATCH", data);

  if (!res.ok) {
    throw new Error("Payment Failed");
  }

  return res.json();
};