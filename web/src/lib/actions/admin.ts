"use server";
import { AreaFormValues } from "@/components/dashboard/area-form-fields";
import { Category } from "../categories";
import { protectedMutation } from "../core/session-server";
import { Operator } from "@/type/operator";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const addCategories = async (category: unknown) => {
  const api = `${BASE_URL}/api/admin/categories`;
  const res = await protectedMutation(api, "POST", category);
  return res.json();
};

export const updateCategory = async (id: string, updateData: Category) => {
  const api = `${BASE_URL}/api/admin/category/${id}`;
  const res = await protectedMutation(api, "PATCH", updateData);
  return res.json();
};

export const deleteCategory = async (id: string) => {
  const api = `${BASE_URL}/api/admin/category/${id}`;
  const res = await protectedMutation(api, "DELETE");
  return res.json();
};
export const deleteServiceArea = async (id: string) => {
  const api = `${BASE_URL}/api/admin/service-area/${id}`;
  const res = await protectedMutation(api, "DELETE");
  return res.json();
};

export const addServiceArea = async (data: AreaFormValues) => {
  const api = `${BASE_URL}/api/admin/service-area/`;
  const res = await protectedMutation(api, "POST", data);
  return res.json();
};
export const updateServiceArea = async (
  id: string,
  updateData: AreaFormValues,
) => {
  const api = `${BASE_URL}/api/admin/service-area/${id}`;
  const res = await protectedMutation(api, "PATCH", updateData);
  return res.json();
};

export const deleteOperator = async (id: string) => {
  const api = `${BASE_URL}/api/admin/operators/${id}`;
  const res = await protectedMutation(api, "DELETE");
  return res.json();
};

export const updateOperator = async (id: string, updateData: Operator) => {
  const api = `${BASE_URL}/api/admin/operators/${id}`;
  const res = await protectedMutation(api, "PATCH", updateData);
  return res.json();
};
type AssignOperatorPayload = {
  operatorId: string;
  name: string;
  phone: string;
  pickupRequestId: string;
};

export const assignOperator = async (updateData: AssignOperatorPayload) => {
  const api = `${BASE_URL}/api/admin/pickup-request/op-assign/${updateData.pickupRequestId}`;
  const res = await protectedMutation(api, "PATCH", updateData);

  if (!res.ok) {
    throw new Error("Failed to assign operator");
  }

  return res.json();
};
type PickupRequestStatusPayload = {
  pickupReqId: string;
  status: "approve" | "reject";
  reason?: string;
};

export const pickupRequestAppRej = async (
  updateData: PickupRequestStatusPayload,
) => {
  const api = `${BASE_URL}/api/admin/pickup-request/status/${updateData.pickupReqId}`;
  const res = await protectedMutation(api, "PATCH", updateData);

  if (!res.ok) {
    throw new Error("Failed to update pickup request status");
  }

  return res.json();
};

//operator actions-----------------------------------------------------------------------






type UpdatePickupDatePayload = {
  requestId: string;
  pickupDate: string;
  timeSlot: string;
  request: string;
};

export const updatePickupDate = async (updateData: UpdatePickupDatePayload) => {
  const api = `${BASE_URL}/api/operator/pickup-date/${updateData.requestId}`;
  const res = await protectedMutation(api, "PATCH", updateData);

  if (!res.ok) {
    throw new Error("Failed to update pickup date and status");
  }

  return res.json();
};
type UpdateActualWeightPayload = {
  requestId: string;
  items: {
    categoryId: string;
    actualWeightKg: number;
  }[];
  finalCollectionFee: number;
  request: string;
};

export const updateActualWeight = async (
  updateData: UpdateActualWeightPayload,
) => {
  const api = `${BASE_URL}/api/operator/updateActualWeight/${updateData.requestId}`;
  const res = await protectedMutation(api, "PATCH", updateData);

  if (!res.ok) {
    throw new Error("Failed to update actual weight");
  }

  return res.json();
};



export const createInvoice = async (data: {requestId: string,request:string})=>{
   const api = `${BASE_URL}/api/operator/createInvoice/${data.requestId}`;
  const res = await protectedMutation(api, "PATCH", data);

  if (!res.ok) {
    throw new Error("Failed to update requst: await_payment");
  }

  return res.json();
}
type PostRecycleRecordPayload = {
  _id: string;
  loggedUserId: string;
  totalRecycleWeight: number;
  totalNonRecycleWeight: number;
  recyclingCenter: string | null;
  recyclingNote: string;
  processingStatus: "PENDING" | "PROCESSED";
  request: string;
};

export const postRecycleRecord = async (data: PostRecycleRecordPayload) => {
  const api = `${BASE_URL}/api/operator/recycle-record/${data.loggedUserId}`;
  const res = await protectedMutation(api, "POST", data);

  if (!res.ok) {
    throw new Error("Failed to save recycling record");
  }

  return res.json();
};



