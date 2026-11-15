import Link from "next/link";
import { StorefrontIcon } from "./icons";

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
            Tienda propia para Colombia con catálogo inicial, precios en COP y una
            experiencia visual pensada para comercio electrónico.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Tienda
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="transition hover:text-white" href="#catalogo">Catálogo</Link></li>
            <li><Link className="transition hover:text-white" href="#beneficios">Beneficios</Link></li>
            <li><Link className="transition hover:text-white" href="#contacto">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Categorías
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link className="transition hover:text-white" href="#catalogo">Tecnología</Link></li>
            <li><Link className="transition hover:text-white" href="#catalogo">Hogar</Link></li>
            <li><Link className="transition hover:text-white" href="#catalogo">Moda</Link></li>
            <li><Link className="transition hover:text-white" href="#catalogo">Belleza</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Contacto
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li>Colombia</li>
            <li>hola@globalventas.example</li>
            <li>+57 601 555 0100</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 GlobalVentas. Todos los derechos reservados.</p>
          <p>Contenido de demostración · Precios en COP · Colombia</p>
        </div>
      </div>
    </footer>
  );
}
