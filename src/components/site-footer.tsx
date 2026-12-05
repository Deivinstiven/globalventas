import Link from "next/link";
import { StorefrontIcon } from "./icons";

const footerCategories = [
  "Celulares",
  "Electrodomésticos",
  "Sonido",
  "Belleza",
  "Hogar",
  "Accesorios",
];

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="#inicio" className="flex items-center gap-3 text-white">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
              <StorefrontIcon className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              Global<span className="text-indigo-400">Ventas</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            Catálogo de productos GlobalVentas para Colombia: precios en COP,
            fotos de referencia y atención directa por WhatsApp.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Catálogo
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="transition hover:text-white" href="#catalogo">Todos los productos</Link></li>
            <li><Link className="transition hover:text-white" href="#beneficios">Beneficios</Link></li>
            <li><Link className="transition hover:text-white" href="#contacto">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Categorías
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {footerCategories.map((category) => (
              <li key={category}>
                <Link className="transition hover:text-white" href="#catalogo">
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Contacto
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li>Colombia</li>
            <li>WhatsApp: +57 300 123 4567</li>
            <li>Atención en español</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 GlobalVentas. Todos los derechos reservados.</p>
          <p>Catálogo en COP · Colombia</p>
        </div>
      </div>
    </footer>
  );
}
