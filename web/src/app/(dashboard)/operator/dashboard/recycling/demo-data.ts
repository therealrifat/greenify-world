import type { RecyclingCenterOption, RecyclingRecord } from "@/type/customer";

export const DEMO_RECYCLING_CENTERS: RecyclingCenterOption[] = [
  {
    value: "greenify-central-hub",
    label: "Greenify Central Hub",
    status: "active",
  },
  {
    value: "north-recycling-center",
    label: "North Recycling Center",
    status: "active",
  },
  {
    value: "riverside-processing-facility",
    label: "Riverside Processing Facility",
    status: "active",
  },
  {
    value: "old-south-depot",
    label: "Old South Depot",
    status: "inactive",
  },
];

export const DEMO_RECYCLING_RECORDS: RecyclingRecord[] = [
  {
    _id: "674a1b2c3d4e5f0012a00001",
    customerName: "Tasnim Rahman",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00001",
        name: "Paper",
        actualWeightKg: 12.5,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00002",
        name: "Plastic",
        actualWeightKg: 8.25,
      },
    ],
    actualTotalWeight: 20.75,
  },
  {
    _id: "674a1b2c3d4e5f0012a0000i2",
    customerName: "Ariful Islam",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00002",
        name: "Plastic",
        actualWeightKg: 15,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 6.4,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 9.1,
      },
    ],
    actualTotalWeight: 30.5,
  },
  {
    _id: "674a1b2c3d4e5f0012a0000e2",
    customerName: "Ariful Islam",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00002",
        name: "Plastic",
        actualWeightKg: 15,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 6.4,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 9.1,
      },
    ],
    actualTotalWeight: 30.5,
  },
  {
    _id: "674a1b2c3d4e5f0012a0000s2",
    customerName: "Ariful Islam",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00002",
        name: "Plastic",
        actualWeightKg: 15,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 6.4,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 9.1,
      },
    ],
    actualTotalWeight: 30.5,
  },
  {
    _id: "674a1b2c3d4e5f0012a0000d2",
    customerName: "Ariful Islam",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00002",
        name: "Plastic",
        actualWeightKg: 15,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 6.4,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 9.1,
      },
    ],
    actualTotalWeight: 30.5,
  },
  {
    _id: "674a1b2c3d4e5f0012a00003",
    customerName: "Nusrat Jahan",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00001",
        name: "Paper",
        actualWeightKg: 18.75,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00005",
        name: "Organic",
        actualWeightKg: 11.25,
      },
    ],
    actualTotalWeight: 30,
  },
  {
    _id: "674a1b2c3d4e5f0012a000084",
    customerName: "Mahmudul Hasan",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 22.3,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 4.7,
      },
    ],
    actualTotalWeight: 27,
  },
  {
    _id: "674a1b2c3d4e5f0012a000054",
    customerName: "Mahmudul Hasan",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 22.3,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 4.7,
      },
    ],
    actualTotalWeight: 27,
  },
  {
    _id: "674a1b2c3d4e5f0012a000044",
    customerName: "Mahmudul Hasan",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 22.3,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 4.7,
      },
    ],
    actualTotalWeight: 27,
  },
  {
    _id: "674a1b2c3d4e5f0012a00004",
    customerName: "Mahmudul Hasan",
    items: [
      {
        categoryId: "673c0e1a2b3c4d0010c00004",
        name: "Metal",
        actualWeightKg: 22.3,
      },
      {
        categoryId: "673c0e1a2b3c4d0010c00003",
        name: "Glass",
        actualWeightKg: 4.7,
      },
    ],
    actualTotalWeight: 27,
  },
];
