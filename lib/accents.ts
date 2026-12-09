import type { CategoryAccent } from "@/lib/data";

export type AccentStyle = {
  iconWrap: string;
  icon: string;
  chart: string;
  badge: string;
  glow: string;
  monogram: string;
  bank: string;
  button: string;
};

export const accentStyles: Record<CategoryAccent, AccentStyle> = {
  blue: {
    iconWrap: "bg-sky-500/12",
    icon: "text-sky-300",
    chart: "stroke-sky-400/70",
    badge: "bg-sky-500/10 text-sky-200 ring-sky-400/20",
    glow: "group-hover:border-sky-400/40",
    monogram: "bg-sky-500/12 text-sky-200 ring-sky-400/25",
    bank: "text-sky-300",
    button: "bg-sky-500/15 text-sky-100 hover:bg-sky-500/25",
  },
  orange: {
    iconWrap: "bg-orange-500/12",
    icon: "text-orange-300",
    chart: "stroke-orange-400/70",
    badge: "bg-orange-500/10 text-orange-200 ring-orange-400/20",
    glow: "group-hover:border-orange-400/40",
    monogram: "bg-orange-500/12 text-orange-200 ring-orange-400/25",
    bank: "text-orange-300",
    button: "bg-orange-500/15 text-orange-100 hover:bg-orange-500/25",
  },
};
