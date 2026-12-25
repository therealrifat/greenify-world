export type PickupInformation = {
  address: string;
  areaId: string;
  pickupDate: string;
  timeSlot: string;
  instructions: string;
};

export type PickupItemPayload = {
  categoryId: string;
  name: string;
  quantityKg: number;
  actualWeightKg: number | null;
  unitPrice: number;
  estimatedFee: number;
};

export type PickupRequestPayload = {
  items: PickupItemPayload[];
  createdAt: string;
  assignedOperator: AssignedOperator | null;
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
export type MyPickupRequest = PickupRequestPayload & {
  _id: string;
};

export type AssignedOperator = {
  operatorId: string;
  name: string;
  phone: string;
};

export type PickupRequestRecord = {

  _id: string;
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
  createdAt: string
  pickupDate: string;
  timeSlot: string;
  instructions: string;
  actualCollectedWeightKg: number | null;
  finalCollectionFee: number | null;
  assignedOperator: AssignedOperator | null;
  collectionNotes: string;
};

export type AdminPickupRequest = PickupRequestRecord & {
  customerName: string;
};

export type OperatorPickupRequest = PickupRequestRecord & {
  customerName: string;
};

export type RecyclingItem = {
  categoryId: string;
  name: string;
  actualWeightKg: number;
};

export type RecyclingRecord = {
  _id: string;
  customerName: string;
  items: RecyclingItem[];
  actualTotalWeight: number;
};

export type RecyclingCenterOption = {
  value: string;
  label: string;
  status: "active" | "inactive";
};

export type RecyclingProcessingStatus = "PENDING" | "PROCESSED";


