import {
  Layers3,
  Orbit,
  ShieldCheck,
  Sparkles,
  Waves,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { FeatureItem } from "@/data/siteConfig";

const iconMap: Record<FeatureItem["icon"], LucideIcon> = {
  orbit: Orbit,
  signal: Waves,
  layers: Layers3,
  shield: ShieldCheck,
  spark: Sparkles,
  flow: Workflow,
};

export function FeatureIcon({ name }: { name: FeatureItem["icon"] }) {
  const Icon = iconMap[name];
  return <Icon className="h-5 w-5" aria-hidden />;
}
