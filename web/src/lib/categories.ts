export type CategoryStatus = "active" | "inactive";

export type Category = {
  _id: string;
  name: string;
  description: string;
  pricePerKg: number;
  imageUrl: string;
  status: CategoryStatus;
  acceptedExamples?: string[];

};

