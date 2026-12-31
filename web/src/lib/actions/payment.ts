"use server";
import { protectedMutation } from "../core/api-client"
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL


export const payNowRequest = async (data: {requestId: string}) => {
   const api = `${BASE_URL}/api/customer/pay-now/`
  const res = await protectedMutation(api, "POST", data);

//   if (!res.ok) {
//     throw new Error("Failed to submit pickup request");
//   }

  return res.json();
};