import type { Product } from "@/data/products";

// TODO: reemplazar por el número real de WhatsApp de la tienda (formato internacional, sin + ni espacios).
export const WHATSAPP_NUMBER = "573001234567";

export function whatsappUrl(
  product: Pick<Product, "name" | "sku" | "category">,
): string {
  const ref = product.sku ? ` (ref. ${product.sku})` : "";
  const text = `Hola, me interesa ${product.name}${ref} de la categoría ${product.category}. ¿Me confirmas precio y disponibilidad?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function catalogShareText(url: string): string {
  return `Mira el catálogo de productos de GlobalVentas: ${url}`;
}
