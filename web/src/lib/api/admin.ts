import { authFetch } from "../core/session-server";
import type { ActiveOperatorOption } from "@/type/operator";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getCategories = async () => {
  const api = `${BASE_URL}/api/admin/categories`;
  const res = await authFetch(api);
  return res.json();
};

export const getSingleCategory = async (categoryId: string) => {
  const api = `${BASE_URL}/api/admin/category/${categoryId}`;
  const res = await authFetch(api);
  return res.json();
};

export const getServiceArea = async () => {
  const api = `${BASE_URL}/api/admin/service-area`;
  const res = await authFetch(api);
  return res.json();
};
export const getOperators = async () => {
  const api = `${BASE_URL}/api/admin/operators`;
  const res = await authFetch(api);
  return res.json();
};

export const getAllPickupRequest = async (query = "") => {
  const api = `${BASE_URL}/api/admin/pickup-requests${query ? `?${query}` : ""}`;
  const res = await authFetch(api);
  return res.json();
};
export const getPickupRequestDetails = async (id:string) => {
  const api = `${BASE_URL}/api/admin/pickup-request/${id}`;
  const res = await authFetch(api);
  return res.json();
};

export const getActiveOperator = async (): Promise<ActiveOperatorOption[]> => {
  const api = `${BASE_URL}/api/admin/active-operators/`;
  const res = await authFetch(api);
  return res.json();
};
export const getDashbordSummary = async () => {
  const api = `${BASE_URL}/api/admin/dashboard/number`
  const res = await authFetch(api);
  return res.json();
};
export const getDashbordCharts = async () => {
  const api = `${BASE_URL}/api/admin/dashboard/charts`
  const res = await authFetch(api);
  return res.json();
};


