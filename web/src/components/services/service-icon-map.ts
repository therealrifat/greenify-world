import {
  Cog,
  Cpu,
  Newspaper,
  Recycle,
  Sprout,
  Wine,
  type LucideIcon,
} from "lucide-react";

import type { Category } from "@/lib/categories";

type ServicePresentation = {
  icon: LucideIcon;
  serviceDescription: string;
};

const SERVICE_PRESENTATION: Record<string, ServicePresentation> = {
  plastic: {
    icon: Recycle,
    serviceDescription:
      "Doorstep collection for sorted plastic bottles, containers, and packaging, weighed at pickup and sent for recycling.",
  },
  paper: {
    icon: Newspaper,
    serviceDescription:
      "Pickup for clean newspapers, cardboard, and office paper, carefully kept dry for repulping into new paper products.",
  },
  glass: {
    icon: Wine,
    serviceDescription:
      "Safe collection of bottles and jars, handled with care and prepared for reuse or glass recovery.",
  },
  metal: {
    icon: Cog,
    serviceDescription:
      "Recovery of aluminium cans, steel tins, and scrap metal with accurate weight-based collection fees.",
  },
  organic: {
    icon: Sprout,
    serviceDescription:
      "Separate collection of food scraps and garden waste to be composted instead of sent to landfill.",
  },
  electronics: {
    icon: Cpu,
    serviceDescription:
      "Responsible handling of old phones, cables, and small devices through safe e-waste recycling.",
  },
};

export function getServicePresentation(
  category: Pick<Category, "name">,
): ServicePresentation {
  const key = category.name.trim().toLowerCase();
  const match = SERVICE_PRESENTATION[key];

  if (match) return match;

  return {
    icon: Recycle,
    serviceDescription: `Scheduled doorstep collection for ${category.name.toLowerCase()} waste, weighed on site and logged for responsible recycling.`,
  };
}
