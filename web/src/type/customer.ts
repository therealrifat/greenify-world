import { PickupItemPayload } from "@/lib/request-pickup";

export type PickupRequestRecord = {
  id: string;
  requestNumber: string;
  requestDate: string;
  items: PickupItemPayload[];
  estimatedCollectionFee: number;
  payment: string;
  customerId: string;
  request: string;
  address: string;
  areaId: string;
  areaName: string;
  pickupDate: string;
  timeSlot: string;
  instructions: string;
};

