import Link from "next/link";
import { ArrowRight, CreditCard, Wallet, Landmark } from "lucide-react";

import { cn } from "@/lib/utils";
import { accentStyles } from "@/lib/accents";
import type { Category, CategoryIcon } from "@/lib/data";

const iconMap: Record<CategoryIcon, typeof CreditCard> = {
  debit: CreditCard,
  credit: Wallet,
  loans: Landmark,
};

function Sparkline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      aria-hidden="true"
      className={cn("h-10 w-full", className)}
    >
      <path
        d="M2 32 L22 24 L42 28 L62 14 L82 20 L102 6 L118 10"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 38 L22 34 L42 36 L62 30 L82 33 L102 26 L118 28"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-40"
      />
    </svg>
  );
}

export function CategoryCard({ category }: { category: Category }) {
  const Icon = iconMap[category.icon];
  const accent = accentStyles[category.accent];

  return (
    <Link
      href={category.href}
      className={cn(
        "card-hover group flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        accent.glow
      )}
    >
      <div className="flex items-center justify-between">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl",
            accent.iconWrap
          )}
        >
          <Icon className={cn("h-5 w-5", accent.icon)} />
        </div>
        <Sparkline className={accent.chart} />
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-semibold tracking-tight text-white">
            {category.title}
          </h3>
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
              accent.badge
            )}
          >
            {category.condition}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-white/60">
          {category.description}
        </p>
      </div>

      <div className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-white/80">
        Оформить заявку
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
