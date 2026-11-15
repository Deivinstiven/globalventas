"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/data/products";
import { ProductCard } from "./product-card";

type CatalogBrowserProps = {
  products: Product[];
  categories: readonly ProductCategory[];
};

export function CatalogBrowser({ products, categories }: CatalogBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "Todos">(
    "Todos",
  );

  const visibleProducts = useMemo(
    () =>
      activeCategory === "Todos"
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory, products],
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {(["Todos", ...categories] as const).map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "Todos"
              ? products.length
              : products.filter((product) => product.category === category).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isActive}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
              }`}
            >
              {category}
              <span className="ml-2 rounded-full bg-white/15 px-2 py-0.5 text-xs">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-slate-500" aria-live="polite">
        Mostrando {visibleProducts.length} productos de muestra
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
