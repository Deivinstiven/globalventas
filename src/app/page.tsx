import { CatalogBrowser } from "@/components/catalog-browser";
import { ChatIcon, ShieldCheckIcon, SparklesIcon, TruckIcon } from "@/components/icons";
import { ShareCatalogButton } from "@/components/share-catalog-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StorefrontHero } from "@/components/storefront-hero";
import { PRODUCT_CATEGORIES, products } from "@/data/products";
import Link from "next/link";

const featuredProduct = products.find((product) => product.featured) ?? products[0];

export default function Home() {
  const benefits = [
    {
      icon: <SparklesIcon className="h-6 w-6" />,
      title: "Precios claros en COP",
      description: "Valores locales y formato de moneda colombiano para una consulta transparente.",
    },
    {
      icon: <ChatIcon className="h-6 w-6" />,
      title: "Asesoría por WhatsApp",
      description: "Cada producto se puede consultar directo por WhatsApp para confirmar precio y disponibilidad.",
    },
    {
      icon: <TruckIcon className="h-6 w-6" />,
      title: "Envíos a toda Colombia",
      description: "Una propuesta comercial preparada para clientes en todo el país.",
    },
    {
      icon: <ShieldCheckIcon className="h-6 w-6" />,
      title: "Catálogo siempre actualizado",
      description: "Información visible y organizada para que el cliente encuentre lo que busca.",
    },
  ];

  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="bg-slate-950 text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2.5 text-center text-xs font-medium sm:px-6 lg:px-8">
          <TruckIcon className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            Catálogo GlobalVentas · Precios en COP · Colombia
          </span>
        </div>
      </div>

      <SiteHeader />

      <main className="flex-1">
        <StorefrontHero
          featuredProduct={featuredProduct}
          productCount={products.length}
          categoryCount={PRODUCT_CATEGORIES.length}
        />

        <section id="beneficios" className="scroll-mt-24 bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
                Por qué GlobalVentas
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Un catálogo pensado para compradores colombianos.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Explora productos organizados por categoría, con precios en COP y
                consulta directa por WhatsApp.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-indigo-950/5"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-600 text-white">
                    {benefit.icon}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="catalogo" className="scroll-mt-24 bg-slate-50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
                    Catálogo multiproducto
                  </p>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                    Catálogo actualizado
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Explora productos para cada ocasión.
                </h2>
                <p className="mt-4 text-lg leading-8 text-slate-600">
                  Filtra por categoría para recorrer el catálogo completo:
                  celulares, electrodomésticos, sonido, belleza y mucho más.
                </p>
              </div>
              <ShareCatalogButton
                label="Compartir catálogo"
                iconClassName="h-4 w-4"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-5 text-sm font-semibold text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-100"
              />
            </div>

            <div className="mt-10">
              <CatalogBrowser products={products} categories={PRODUCT_CATEGORIES} />
            </div>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-24 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-12 text-white sm:px-10 lg:px-14">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    ¿No encuentras lo que buscas?
                  </h2>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-indigo-100">
                    Escríbenos por WhatsApp y te asesoramos con disponibilidad,
                    precios y envíos a toda Colombia. También puedes compartir el
                    catálogo completo con quien lo necesite.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <ShareCatalogButton
                    label="Compartir por WhatsApp"
                    iconClassName="h-5 w-5"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
                  />
                  <Link
                    href="#catalogo"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-bold text-white transition hover:border-white/60 hover:bg-white/10"
                  >
                    Volver al catálogo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
