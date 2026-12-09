import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { accentStyles } from "@/lib/accents";
import { buttonVariants } from "@/components/ui/button-variants";
import type { BankProduct, CategoryAccent } from "@/lib/data";

export function ProductCard({
  product,
  accent,
}: {
  product: BankProduct;
  accent: CategoryAccent;
}) {
  const style = accentStyles[accent];

  return (
    <div className="card-hover group flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl text-sm font-semibold ring-1 ring-inset",
            product.logoUrl
              ? "h-14 w-24 overflow-hidden bg-transparent ring-transparent sm:h-16 sm:w-28"
              : cn("h-11 w-11", style.monogram)
          )}
          aria-hidden="true"
        >
          {product.logoUrl ? (
            <Image
              src={product.logoUrl}
              alt=""
              width={144}
              height={90}
              className="h-full w-full object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
            />
          ) : (
            product.bankMonogram
          )}
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "text-xs font-semibold tracking-wide uppercase",
              style.bank
            )}
          >
            {product.bank}
          </p>
          <h3 className="mt-0.5 text-base font-semibold tracking-tight text-white">
            {product.name}
          </h3>
        </div>
      </div>

      <ul className="space-y-2">
        {product.conditions.map((condition) => (
          <li
            key={condition}
            className="flex items-start gap-2 text-sm leading-relaxed text-white/65"
          >
            <Check className={cn("mt-0.5 h-4 w-4 shrink-0", style.icon)} />
            {condition}
          </li>
        ))}
      </ul>

      <Link
        href={product.referralUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-auto w-full",
          style.button
        )}
      >
        Оформить
      </Link>
    </div>
  );
}
