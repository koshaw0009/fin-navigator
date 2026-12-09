import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

import { CategoryCard } from "@/components/category-card";
import { CategorySection } from "@/components/category-section";
import { HowItWorks } from "@/components/how-it-works";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="gradient-hero">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 pattern-grid opacity-40" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="container relative mx-auto px-4 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="mx-auto max-w-3xl text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              Только проверенные банки
            </span>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Выгодный банковский продукт — за пару минут
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
              Безопасно, быстро и с максимальной выгодой. Только проверенные
              банки
            </p>

            <div className="mt-8 flex justify-center">
              <Button
                size="lg"
                className="h-12 rounded-xl bg-primary px-7 text-primary-foreground hover:bg-primary/90"
                render={<Link href="#form" />}
              >
                Подобрать продукт
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative pb-20 sm:pb-28">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex items-center justify-center gap-2 text-center">
            <Sparkles className="h-4 w-4 text-white/40" />
            <h2 className="text-lg font-semibold tracking-tight text-white/90 sm:text-xl">
              Выберите категорию продукта
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative pb-20 sm:pb-28">
        <div className="container mx-auto space-y-14 px-4">
          {categories.map((category) => (
            <CategorySection key={category.id} category={category} />
          ))}
        </div>
      </section>

      <HowItWorks />
    </div>
  );
}
