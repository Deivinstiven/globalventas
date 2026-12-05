import Link from "next/link";
import type { Product } from "@/data/products";
import { formatCOP } from "@/lib/format";
import { SparklesIcon, TruckIcon } from "./icons";
import { ProductVisual } from "./product-visual";
import { ShareCatalogButton } from "./share-catalog-button";

type StorefrontHeroProps = {
  featuredProduct: Product;
  productCount: number;
  categoryCount: number;
};

export function StorefrontHero({
  featuredProduct,
  productCount,
  categoryCount,
}: StorefrontHeroProps) {
  return (
    <section id="inicio" className="relative scroll-mt-24 overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,.38),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,.24),transparent_34%)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-200">
            <SparklesIcon className="h-4 w-4" />
            Catálogo · Colombia
          </div>

          <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Un catálogo claro, local y siempre actualizado.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            GlobalVentas presenta su catálogo de productos con precios en pesos
            colombianos y atención directa por WhatsApp para clientes en toda
            Colombia.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#catalogo"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-bold text-slate-950 transition hover:bg-indigo-100"
            >
              Explorar catálogo
            </Link>
            <Link
              href="#beneficios"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-6 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
            >
              Ver beneficios
            </Link>
            <ShareCatalogButton
              label="Compartir catálogo"
              iconClassName="h-5 w-5"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-bold text-white transition hover:bg-emerald-600"
            />
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Productos
              </dt>
              <dd className="mt-2 text-2xl font-bold">{productCount}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Categorías
              </dt>
              <dd className="mt-2 text-2xl font-bold">{categoryCount}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Moneda
              </dt>
              <dd className="mt-2 text-2xl font-bold">COP</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-indigo-500/20 blur-3xl" />
          <article className="relative rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/20 backdrop-blur-md sm:p-6">
            <ProductVisual
              product={featuredProduct}
              className="aspect-[4/3] rounded-[1.5rem]"
              iconClassName="h-20 w-20"
            />
            <div className="mt-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-200">
                    Destacado
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight">
                    {featuredProduct.name}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-300">
                    {featuredProduct.description}
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl bg-emerald-400/15 px-3 py-2 text-right ring-1 ring-emerald-300/30">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200">
                    Precio
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {featuredProduct.price != null
                      ? formatCOP(featuredProduct.price)
                      : "Consultar precio"}
                  </p>
                </div>
              </div>
              <Link
                href="#catalogo"
                className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-slate-950 transition hover:bg-indigo-100"
              >
                Ver en catálogo
              </Link>
            </div>
          </article>

          <div className="absolute -left-4 top-10 hidden items-center gap-3 rounded-2xl border border-white/15 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-white shadow-xl backdrop-blur md:flex lg:-left-10">
            <TruckIcon className="h-5 w-5 text-emerald-400" />
            Envíos nacionales
          </div>
        </div>
      </div>
    </section>
  );
}
