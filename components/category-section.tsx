import { CreditCard, Landmark, Wallet } from "lucide-react";

import { cn } from "@/lib/utils";
import { accentStyles } from "@/lib/accents";
import { ProductCard } from "@/components/product-card";
import { productsByCategory } from "@/lib/data";
import type { Category, CategoryIcon } from "@/lib/data";

const iconMap: Record<CategoryIcon, typeof CreditCard> = {
  debit: CreditCard,
  credit: Wallet,
  loans: Landmark,
};

export function CategorySection({ category }: { category: Category }) {
  const Icon = iconMap[category.icon];
  const style = accentStyles[category.accent];
  const products = productsByCategory[category.id] ?? [];

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className="scroll-mt-20"
    >
      <div className="mb-6 flex items-center gap-3">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            style.iconWrap
          )}
        >
          <Icon className={cn("h-5 w-5", style.icon)} />
        </div>
        <div>
          <h2
            id={`${category.id}-heading`}
            className="text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            {category.title}
          </h2>
          <p className="text-sm text-white/55">{category.condition}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            accent={category.accent}
          />
        ))}
      </div>
    </section>
  );
}
