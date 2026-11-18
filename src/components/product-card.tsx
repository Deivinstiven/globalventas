import type { Product } from "@/data/products";
import { formatCOP } from "@/lib/format";
import { CartIcon } from "./icons";
import { ProductVisual } from "./product-visual";

export function ProductCard({ product }: { product: Product }) {
  const meta = product.sku ? `Ref. ${product.sku}` : "";

  return (
    <article
      id={product.id}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5"
    >
      <ProductVisual product={product} className="aspect-[4/3]" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            {product.category}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
            COP
          </span>
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-7 text-slate-950">
          {product.name}
        </h3>
        {meta ? (
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
            {meta}
          </p>
        ) : null}
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
          {product.description}
        </p>
        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xl font-bold tracking-tight text-slate-950">
                {formatCOP(product.price)}
              </p>
              {product.oldPrice ? (
                <p className="mt-1 text-sm text-slate-400 line-through">
                  {formatCOP(product.oldPrice)}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              aria-label={`Agregar ${product.name} al carrito`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              <CartIcon className="h-4 w-4" />
              Agregar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
