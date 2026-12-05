import type { Product } from "@/data/products";

// Número de WhatsApp de la tienda en formato internacional, solo dígitos (wa.me).
export const WHATSAPP_NUMBER = "573217303174";

export function whatsappUrl(
  product: Pick<Product, "name" | "sku" | "category">,
): string {
  const ref = product.sku ? ` (ref. ${product.sku})` : "";
  const text = `Hola, me interesa ${product.name}${ref}. Quiero consultar precio y disponibilidad. ¿Me pueden ayudar con la compra?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function catalogShareText(url: string): string {
  return `Mira el catálogo de productos de GlobalVentas: ${url}`;
}
