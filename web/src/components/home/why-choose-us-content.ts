import {
  CalendarCheck2,
  ClipboardCheck,
  Leaf,
  Recycle,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type PlatformBenefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const WHY_CHOOSE_US_BENEFITS: PlatformBenefit[] = [
  {
    icon: CalendarCheck2,
    title: "Book a pickup in minutes",
    description:
      "Choose your waste categories, estimate the quantity, and pick a convenient date and time slot without phone calls.",
  },
  {
    icon: Wallet,
    title: "Fair, transparent pricing",
    description:
      "See an estimated fee before you submit, then pay based on the actual weight collected - no hidden surprises.",
  },
  {
    icon: ClipboardCheck,
    title: "Track every request",
    description:
      "Follow your pickup from Requested and Scheduled through Collection, Payment, and Completion in one dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable, accountable service",
    description:
      "Assigned operators, confirmed schedules, and verified collection records keep every pickup dependable.",
  },
  {
    icon: Recycle,
    title: "Responsible recycling records",
    description:
      "Collected materials are weighed, sorted, and documented with recyclable and non-recyclable breakdowns.",
  },
  {
    icon: Leaf,
    title: "A cleaner community",
    description:
      "Divert reusable materials from landfills and help build a greener, more sustainable neighborhood.",
  },
];
