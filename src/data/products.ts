export const PRODUCT_CATEGORIES = [
  "Tecnología",
  "Hogar",
  "Moda",
  "Belleza",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
export type ProductAccent =
  | "indigo"
  | "violet"
  | "cyan"
  | "blue"
  | "amber"
  | "emerald"
  | "orange"
  | "teal"
  | "rose"
  | "slate"
  | "zinc"
  | "fuchsia";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  accent: ProductAccent;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "audifonos-aurora",
    name: "Audífonos inalámbricos Aurora",
    category: "Tecnología",
    description: "Audio equilibrado, estuche de carga y controles táctiles para el día a día.",
    price: 349900,
    oldPrice: 429900,
    rating: 4.8,
    reviews: 126,
    accent: "indigo",
    featured: true,
  },
  {
    id: "teclado-andino",
    name: "Teclado mecánico Andino",
    category: "Tecnología",
    description: "Switches responsivos, iluminación RGB y conexión USB-C.",
    price: 289900,
    rating: 4.7,
    reviews: 84,
    accent: "violet",
  },
  {
    id: "monitor-visionpro",
    name: "Monitor 27 pulgadas VisionPro",
    category: "Tecnología",
    description: "Panel IPS Full HD, ajuste de altura y soporte VESA.",
    price: 899900,
    oldPrice: 1049900,
    rating: 4.6,
    reviews: 57,
    accent: "cyan",
  },
  {
    id: "bateria-portatil",
    name: "Batería portátil 20.000 mAh",
    category: "Tecnología",
    description: "Carga rápida para celular, tablet y audífonos en cualquier lugar.",
    price: 159900,
    rating: 4.5,
    reviews: 203,
    accent: "blue",
  },
  {
    id: "lampara-nordica",
    name: "Lámpara LED Nórdica",
    category: "Hogar",
    description: "Luz cálida regulable y base estable para espacios de trabajo.",
    price: 119900,
    rating: 4.7,
    reviews: 91,
    accent: "amber",
  },
  {
    id: "sabanas-algodon",
    name: "Juego de sábanas de algodón",
    category: "Hogar",
    description: "Textura suave, ajuste elástico y fácil cuidado para el hogar.",
    price: 189900,
    oldPrice: 229900,
    rating: 4.6,
    reviews: 74,
    accent: "emerald",
  },
  {
    id: "cafetera-programable",
    name: "Cafetera programable",
    category: "Hogar",
    description: "Preparación automática y jarra de vidrio para mañanas más simples.",
    price: 249900,
    rating: 4.4,
    reviews: 68,
    accent: "orange",
  },
  {
    id: "organizador-modular",
    name: "Organizador modular",
    category: "Hogar",
    description: "Piezas apilables para escritorio, closet o zona de estudio.",
    price: 139900,
    rating: 4.3,
    reviews: 45,
    accent: "teal",
  },
  {
    id: "chaqueta-urbana",
    name: "Chaqueta urbana ligera",
    category: "Moda",
    description: "Tela resistente al agua, corte contemporáneo y bolsillos funcionales.",
    price: 219900,
    oldPrice: 269900,
    rating: 4.8,
    reviews: 112,
    accent: "rose",
  },
  {
    id: "maletin-ejecutivo",
    name: "Maletín ejecutivo acolchado",
    category: "Moda",
    description: "Capacidad amplia, compartimento para laptop y materiales duraderos.",
    price: 329900,
    rating: 4.6,
    reviews: 63,
    accent: "slate",
  },
  {
    id: "reloj-minimalista",
    name: "Reloj minimalista",
    category: "Moda",
    description: "Esfera limpia, correa de malla y presencia discreta.",
    price: 179900,
    rating: 4.5,
    reviews: 88,
    accent: "zinc",
  },
  {
    id: "kit-skincare",
    name: "Kit skincare diario",
    category: "Belleza",
    description: "Rutina facial con limpiador, tónico y crema hidratante.",
    price: 159900,
    oldPrice: 189900,
    rating: 4.7,
    reviews: 154,
    accent: "fuchsia",
  },
];
