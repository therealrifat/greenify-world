import { authFetch } from "../core/session-server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getMyRequestPickup = async () => {
  const api = `${BASE_URL}/api/customer/request-pickup/6b2577a8a07aac90230c9618`;
  const res = await authFetch(api);
  return res.json();
};
