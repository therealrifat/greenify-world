export type AreaStatus = "active" | "inactive";

export type ServiceArea = {
  _id: string;
  name: string;
  cityOrDistrict: string;
  description: string;
  status: AreaStatus;
};

// Demo areas for now; replace with DB-fetched areas later.
export const DEMO_ACTIVE_AREAS: ServiceArea[] = [
  {
    _id: "dhaka-north",
    name: "Dhaka North",
    cityOrDistrict: "Dhaka",
    description: "Northern Dhaka service coverage area.",
    status: "active",
  },
  {
    _id: "dhaka-south",
    name: "Dhaka South",
    cityOrDistrict: "Dhaka",
    description: "Southern Dhaka service coverage area.",
    status: "active",
  },
  {
    _id: "mirpur",
    name: "Mirpur",
    cityOrDistrict: "Dhaka",
    description: "Mirpur and nearby neighborhoods.",
    status: "active",
  },
  {
    _id: "uttara",
    name: "Uttara",
    cityOrDistrict: "Dhaka",
    description: "Uttara sectors and surrounding blocks.",
    status: "active",
  },
  {
    _id: "dhanmondi",
    name: "Dhanmondi",
    cityOrDistrict: "Dhaka",
    description: "Dhanmondi residential and commercial area.",
    status: "active",
  },
  {
    _id: "gulshan",
    name: "Gulshan",
    cityOrDistrict: "Dhaka",
    description: "Gulshan and nearby service zone.",
    status: "inactive",
  },
  {
    _id: "01253fjdkfdj566",
    name: "ss",
    cityOrDistrict: "Dhaka",
    description: "Gulshan and nearby service zone.",
    status: "inactive",
  },
  {
    _id: "01253fjdkfdj5dd",
    name: "Moon",
    cityOrDistrict: "Dhaka",
    description: "Gulshan and nearby service zone.",
    status: "inactive",
  },
];
