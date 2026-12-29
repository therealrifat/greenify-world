import type { OperatorPickupRequest, RecyclingRecord } from "@/type/customer";
import { authFetch } from "../core/session-server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getOpPickupRequest = async (id: string, query = "") => {
  const api = `${BASE_URL}/api/operator/pickup-request/${id}${query ? `?${query}` : ""}`;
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




export const getRecycleRequest = async (
  opId: string,
): Promise<RecyclingRecord[]> => {
  const api = `${BASE_URL}/api/operator/recycle-record/${opId}`;
  const res = await authFetch(api);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
};