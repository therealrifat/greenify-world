export type PickupStep = {
  id: string;
  title: string;
};

export const PICKUP_STEPS: PickupStep[] = [
  { id: "category", title: "Select category" },
  { id: "quantity", title: "Estimated quantity" },
  { id: "pickup-information", title: "Pickup information" },
  { id: "review", title: "Review request" },
];
