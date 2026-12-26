export type ProcessIllustrationKind =
  | "request"
  | "approval"
  | "collection"
  | "payment"
  | "recycling";

export type ProcessStep = {
  stepNumber: number;
  title: string;
  description: string;
  illustration: ProcessIllustrationKind;
};

export const COLLECTION_PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "Submit a collection request",
    description:
      "Choose your waste categories, enter the estimated quantity, and pick your pickup date and time slot.",
    illustration: "request",
  },
  {
    stepNumber: 2,
    title: "Admin approves the request",
    description:
      "Our team reviews the request, confirms coverage in your area, and assigns an available operator.",
    illustration: "approval",
  },
  {
    stepNumber: 3,
    title: "Operator collects the waste",
    description:
      "Your assigned operator arrives on schedule, collects the materials, and records the actual weight.",
    illustration: "collection",
  },
  {
    stepNumber: 4,
    title: "Customer pays the collection fee",
    description:
      "Review the final fee based on the recorded weight and complete payment through the secure gateway.",
    illustration: "payment",
  },
  {
    stepNumber: 5,
    title: "Waste is sorted and recycled",
    description:
      "Collected materials are sorted, processed, and logged for recyclable and non-recyclable recovery.",
    illustration: "recycling",
  },
];
