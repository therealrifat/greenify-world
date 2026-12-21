export type CategoryStatus = "active" | "inactive";

export type Category = {
  _id: string;
  name: string;
  description: string;
  pricePerKg: number;
  imageUrl: string;
  status: CategoryStatus;
};

const categoryImage = (label: string, color: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="16" fill="${color}" />
      <circle cx="48" cy="48" r="30" fill="rgba(255,255,255,0.22)" />
      <text x="48" y="55" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="700" fill="#ffffff">${label}</text>
    </svg>`,
  )}`;

export const DEMO_CATEGORIES: Category[] = [
  {
    id: "plastic",
    name: "Plastic",
    description: "Bottles, containers, packaging",
    pricePerKg: 18,
    imageUrl: categoryImage("PL", "#16a34a"),
    status: "active",
  },
  {
    id: "paper-cardboard",
    name: "Paper & cardboard",
    description: "Newspapers, boxes, office paper",
    pricePerKg: 12,
    imageUrl: categoryImage("PC", "#d97706"),
    status: "active",
  },
  {
    id: "glass",
    name: "Glass",
    description: "Bottles, jars, glass containers",
    pricePerKg: 8,
    imageUrl: categoryImage("GL", "#0284c7"),
    status: "active",
  },
  {
    id: "metal",
    name: "Metal",
    description: "Cans, tins, clean foil",
    pricePerKg: 24,
    imageUrl: categoryImage("MT", "#475569"),
    status: "active",
  },
  {
    id: "organic",
    name: "Organic",
    description: "Fruit, vegetable and coffee scraps",
    pricePerKg: 6,
    imageUrl: categoryImage("OR", "#65a30d"),
    status: "active",
  },
  {
    id: "electronics",
    name: "Electronics",
    description: "Cables, phones, small appliances",
    pricePerKg: 36,
    imageUrl: categoryImage("EL", "#7c3aed"),
    status: "active",
  },
  {
    id: "electronicsd",
    name: "Electronicss",
    description: "Cables, rifat,phones, small appliances",
    pricePerKg: 36,
    imageUrl: categoryImage("ED", "#e11d48"),
    status: "inactive",
  },
  {
    id: "test",
    name: "sample",
    description: "Cables, rifat,phones, small appliances",
    pricePerKg: 36,
    imageUrl: categoryImage("TS", "#ea580c"),
    status: "inactive",
  },
  {
    id: "testS",
    name: "RAFASAN",
    description: "Cables, rifat,phones, small appliances",
    pricePerKg: 36,
    imageUrl: categoryImage("RS", "#c026d3"),
    status: "inactive",
  },
];
