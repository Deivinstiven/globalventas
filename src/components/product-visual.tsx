import Image from "next/image";
import type { Product } from "@/data/products";
import { CategoryIcon } from "./icons";

const accentStyles: Record<Product["accent"], string> = {
  indigo: "bg-gradient-to-br from-indigo-500 via-blue-600 to-cyan-500",
  violet: "bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-500",
  cyan: "bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600",
  blue: "bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600",
  amber: "bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500",
  emerald: "bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600",
  orange: "bg-gradient-to-br from-orange-400 via-amber-500 to-rose-500",
  teal: "bg-gradient-to-br from-teal-400 via-emerald-500 to-green-600",
  rose: "bg-gradient-to-br from-rose-500 via-pink-600 to-fuchsia-600",
  slate: "bg-gradient-to-br from-slate-500 via-slate-700 to-slate-900",
  zinc: "bg-gradient-to-br from-zinc-400 via-zinc-600 to-zinc-800",
  fuchsia: "bg-gradient-to-br from-fuchsia-500 via-pink-600 to-rose-500",
};

type ProductVisualProps = {
  product: Product;
  className?: string;
  iconClassName?: string;
};

export function ProductVisual({
  product,
  className = "",
  iconClassName = "h-14 w-14",
}: ProductVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${accentStyles[product.accent]} ${className}`}
    >
      {product.image ? (
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:24px_24px]" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-black/10" />
          <div className="absolute inset-0 grid place-items-center p-6">
            <div className="rounded-3xl bg-white/15 p-5 text-white ring-1 ring-white/25 backdrop-blur-sm">
              <CategoryIcon category={product.category} className={iconClassName} />
            </div>
          </div>
        </>
      )}
      <div className="absolute bottom-4 left-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/20 backdrop-blur-sm">
        {product.category}
      </div>
    </div>
  );
}
