import type { Product } from "@/data/products";
import { formatCOP } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { ProductVisual } from "./product-visual";

export function ProductCard({ product }: { product: Product }) {
  const meta = product.sku ? `Ref. ${product.sku}` : "";
  const isWhatsApp = product.cta === "whatsapp" || product.price == null;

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
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${
              isWhatsApp
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {isWhatsApp ? "WhatsApp" : "COP"}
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
          {isWhatsApp ? (
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-emerald-600">
                  Consultar precio
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Disponibilidad por confirmar
                </p>
              </div>
              <a
                href={whatsappUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar ${product.name} por WhatsApp`}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xl font-bold tracking-tight text-slate-950">
                    {formatCOP(product.price ?? 0)}
                  </p>
                  {product.oldPrice ? (
                    <p className="mt-1 text-sm text-slate-400 line-through">
                      {formatCOP(product.oldPrice)}
                    </p>
                  ) : null}
                </div>
              </div>
              <a
                href={whatsappUrl(product)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar ${product.name} por WhatsApp`}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-emerald-500 text-sm font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Consultar por WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
