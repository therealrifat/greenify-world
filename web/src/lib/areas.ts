export type ServiceArea = {
  id: string;
  name: string;
};

// Demo active areas for now; replace with DB-fetched active areas later.
export const DEMO_ACTIVE_AREAS: ServiceArea[] = [
  { id: "dhaka-north", name: "Dhaka North" },
  { id: "dhaka-south", name: "Dhaka South" },
  { id: "mirpur", name: "Mirpur" },
  { id: "uttara", name: "Uttara" },
  { id: "dhanmondi", name: "Dhanmondi" },
  { id: "gulshan", name: "Gulshan" },
];
