export type AwarenessIconName =
  | "sort"
  | "rinse"
  | "reuse"
  | "ewaste"
  | "compost"
  | "guide";

export type AwarenessTip = {
  icon: AwarenessIconName;
  title: string;
  description: string;
};

export type AwarenessFact = {
  id: string;
  text: string;
};

export const RECYCLING_AWARENESS_TIPS: AwarenessTip[] = [
  {
    icon: "sort",
    title: "Sort at the source",
    description:
      "Separate plastic, paper, glass, and metal at home so clean materials can be recovered instead of sent to landfill.",
  },
  {
    icon: "rinse",
    title: "Rinse and dry containers",
    description:
      "A quick rinse keeps bottles and jars free of food residue, reducing contamination during sorting and processing.",
  },
  {
    icon: "reuse",
    title: "Reuse before recycling",
    description:
      "Refill bottles, keep reusable bags, and choose durable items to cut down on single-use waste in the first place.",
  },
  {
    icon: "ewaste",
    title: "Keep e-waste separate",
    description:
      "Phones, cables, and batteries contain valuable materials and should never be mixed with household trash.",
  },
  {
    icon: "compost",
    title: "Compost organic scraps",
    description:
      "Food peels and garden trimmings can become nutrient-rich compost when collected separately from dry recyclables.",
  },
  {
    icon: "guide",
    title: "Know what you send",
    description:
      "Check each category's description and book a pickup that matches your materials for smoother, safer collection.",
  },
];

export const RECYCLING_AWARENESS_FACTS: AwarenessFact[] = [
  {
    id: "clean-streams",
    text: "Clean, dry recyclables are worth more and are easier to turn into new products.",
  },
  {
    id: "single-use",
    text: "Reusing one bottle or bag many times avoids more waste than recycling it once.",
  },
  {
    id: "e-waste",
    text: "Small electronics hold recoverable metals - keep them out of general waste.",
  },
  {
    id: "compost",
    text: "Separating food scraps helps keep paper and cardboard clean for repulping.",
  },
];

export const RECYCLING_AWARENESS_SLOGANS: string[] = [
  "Sort at source",
  "Rinse before recycling",
  "Reuse first",
  "Keep e-waste separate",
  "Compost organics",
  "Choose reusable",
  "Every pickup counts",
];
