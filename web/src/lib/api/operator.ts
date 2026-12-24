import type { OperatorPickupRequest } from "@/type/customer";
import { authFetch } from "../core/session-server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getOpPickupRequest = async (id: string) => {
  const api = `${BASE_URL}/api/operator/pickup-request/${id}`;
  const res = await authFetch(api);
  return res.json();
};

export const getOpPickupRequestDetails = async (
  id: string,
): Promise<OperatorPickupRequest | OperatorPickupRequest[] | null> => {
  const api = `${BASE_URL}/api/operator/pickup-request/${id}/details`;
  const res = await authFetch(api);
  return res.json();
};


