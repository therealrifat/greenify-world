export type ImpactStat = {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: "online-requests",
    value: 24,
    suffix: "/7",
    label: "Online requests",
    description: "Book a pickup anytime from your dashboard, without phone calls.",
  },
  {
    id: "tracked-stages",
    value: 7,
    label: "Tracked stages",
    description: "Follow every request from submission through verified recycling.",
  },
  {
    id: "weight-logged",
    value: 100,
    suffix: "%",
    label: "Weight-logged",
    description: "Final collection fees are based on recorded actual weight.",
  },
  {
    id: "hidden-fees",
    value: 0,
    label: "Hidden fees",
    description: "See the estimated rate before you submit, with no surprises.",
  },
];

export const IMPACT_COMMITMENTS: string[] = [
  "Verified collection weights",
  "Transparent category rates",
  "Accountable operator assignments",
];
