import lampeDuo from "@/assets/products/lampe-duo.jpg.asset.json";
import lampeSalon from "@/assets/products/lampe-salon.jpg.asset.json";
import lampeStudio from "@/assets/products/lampe-studio.jpg.asset.json";

export type Lang = "fr" | "en" | "de";
export type L10n = Record<Lang, string>;

export interface Product {
  id: string;
  category: string;
  /** Optional image path — add your own photo later, e.g. import img from "@/assets/products/xxx.jpg" */
  image?: string;
  name: L10n;
  description: L10n;
  /** Leave undefined to display a "Prix sur demande" button */
  price?: string;
  /** Small label shown over the photo, e.g. the origin of the piece */
  tag?: L10n;
}

export interface ProductCategory {
  id: string;
  label: L10n;
  subcategories: L10n[];
}

export const productCategories: ProductCategory[] = [
  {
    id: "meubles",
    label: { fr: "Meubles", en: "Furniture", de: "Möbel" },
    subcategories: [
      { fr: "Canapés", en: "Sofas", de: "Sofas" },
      { fr: "Tables", en: "Tables", de: "Tische" },
      { fr: "Chaises", en: "Chairs", de: "Stühle" },
      { fr: "Armoires", en: "Wardrobes", de: "Schränke" },
      { fr: "Lits", en: "Beds", de: "Betten" },
      { fr: "Meubles TV", en: "TV units", de: "TV-Möbel" },
      { fr: "Décoration & autres meubles", en: "Decor & other furniture", de: "Deko & weitere Möbel" },
    ],
  },
  {
    id: "carrelage",
    label: { fr: "Carrelage", en: "Tiles", de: "Fliesen" },
    subcategories: [
      { fr: "Carrelage intérieur", en: "Indoor tiles", de: "Innenfliesen" },
      { fr: "Carrelage extérieur", en: "Outdoor tiles", de: "Außenfliesen" },
      { fr: "Carrelage mural", en: "Wall tiles", de: "Wandfliesen" },
      { fr: "Carrelage sol", en: "Floor tiles", de: "Bodenfliesen" },
      { fr: "Styles & finitions", en: "Styles & finishes", de: "Stile & Oberflächen" },
    ],
  },
  {
    id: "sanitaires",
    label: { fr: "Robinets & Sanitaires", en: "Taps & Sanitary", de: "Armaturen & Sanitär" },
    subcategories: [
      { fr: "Robinets de cuisine", en: "Kitchen taps", de: "Küchenarmaturen" },
      { fr: "Robinets de salle de bain", en: "Bathroom taps", de: "Badarmaturen" },
      { fr: "Douches", en: "Showers", de: "Duschen" },
      { fr: "Lavabos", en: "Washbasins", de: "Waschbecken" },
      { fr: "Accessoires sanitaires", en: "Sanitary accessories", de: "Sanitärzubehör" },
    ],
  },
  {
    id: "eclairage",
    label: { fr: "Lampes & Éclairage", en: "Lamps & Lighting", de: "Lampen & Beleuchtung" },
    subcategories: [
      { fr: "Lampes décoratives", en: "Decorative lamps", de: "Dekoleuchten" },
      { fr: "Suspensions", en: "Pendant lights", de: "Pendelleuchten" },
      { fr: "Lampes de table", en: "Table lamps", de: "Tischleuchten" },
      { fr: "Lampadaires", en: "Floor lamps", de: "Stehleuchten" },
      { fr: "Éclairage intérieur", en: "Indoor lighting", de: "Innenbeleuchtung" },
      { fr: "Éclairage extérieur", en: "Outdoor lighting", de: "Außenbeleuchtung" },
    ],
  },
  {
    id: "parfums",
    label: { fr: "Parfums", en: "Fragrances", de: "Parfums" },
    subcategories: [
      { fr: "Parfums Homme", en: "Men's fragrances", de: "Herrendüfte" },
      { fr: "Parfums Femme", en: "Women's fragrances", de: "Damendüfte" },
      { fr: "Parfums mixtes", en: "Unisex fragrances", de: "Unisex-Düfte" },
      { fr: "Coffrets & accessoires", en: "Gift sets & accessories", de: "Sets & Zubehör" },
    ],
  },
  {
    id: "tech",
    label: { fr: "Smartphones & Technologie", en: "Smartphones & Tech", de: "Smartphones & Technik" },
    subcategories: [
      { fr: "Smartphones", en: "Smartphones", de: "Smartphones" },
      { fr: "Accessoires smartphones", en: "Smartphone accessories", de: "Smartphone-Zubehör" },
      { fr: "Chargeurs", en: "Chargers", de: "Ladegeräte" },
      { fr: "Écouteurs", en: "Headphones", de: "Kopfhörer" },
      { fr: "Autres accessoires électroniques", en: "Other electronics", de: "Weitere Elektronik" },
    ],
  },
  {
    id: "climatisation",
    label: { fr: "Climatiseurs", en: "Air conditioning", de: "Klimaanlagen" },
    subcategories: [
      { fr: "Climatiseurs", en: "Air conditioners", de: "Klimageräte" },
      { fr: "Modèles & puissances", en: "Models & capacities", de: "Modelle & Leistungen" },
      { fr: "Accessoires de climatisation", en: "AC accessories", de: "Klima-Zubehör" },
    ],
  },
  {
    id: "electromenager",
    label: { fr: "Réfrigérateurs & Électroménager", en: "Fridges & Appliances", de: "Kühlschränke & Haushaltsgeräte" },
    subcategories: [
      { fr: "Réfrigérateurs", en: "Refrigerators", de: "Kühlschränke" },
      { fr: "Congélateurs", en: "Freezers", de: "Gefrierschränke" },
      { fr: "Petit électroménager", en: "Small appliances", de: "Kleingeräte" },
      { fr: "Autres équipements maison", en: "Other home equipment", de: "Weitere Haushaltsgeräte" },
    ],
  },
  {
    id: "autres",
    label: { fr: "Autres produits", en: "Other products", de: "Weitere Produkte" },
    subcategories: [
      { fr: "Nouveautés & pièces uniques", en: "New arrivals & unique pieces", de: "Neuheiten & Einzelstücke" },
    ],
  },
];

const hfbkTag: L10n = {
  fr: "Étude HFBK Hamburg",
  en: "HFBK Hamburg study",
  de: "Studie HFBK Hamburg",
};

/**
 * Product list. Add real products here; set `image` once your photos are ready.
 * Categories without any product show a "coming soon" note on the page.
 */
export const products: Product[] = [
  {
    id: "eclairage-duo",
    category: "eclairage",
    image: lampeDuo.url,
    tag: hfbkTag,
    name: {
      fr: "Lampe Cylindre N°1 — Duo",
      en: "Cylinder Lamp No. 1 — Duo",
      de: "Zylinderleuchte Nr. 1 — Duo",
    },
    description: {
      fr: "Deux cylindres de verre posés sur un socle de bois massif, ampoule à filament. Première étude menée pendant mes études à la HFBK Hamburg.",
      en: "Two glass cylinders on a solid wood base, filament bulb. First study made while studying at the HFBK Hamburg.",
      de: "Zwei Glaszylinder auf einem Sockel aus Massivholz, Fadenlampe. Erste Studie während meines Studiums an der HFBK Hamburg.",
    },
  },
  {
    id: "eclairage-nomade",
    category: "eclairage",
    image: lampeStudio.url,
    tag: hfbkTag,
    name: {
      fr: "Lampe Cylindre N°2 — Nomade",
      en: "Cylinder Lamp No. 2 — Nomad",
      de: "Zylinderleuchte Nr. 2 — Nomade",
    },
    description: {
      fr: "Version nomade du cylindre : verre clair, base de bois tourné, lumière ambrée. Pièce façonnée à la main.",
      en: "The nomad version of the cylinder: clear glass, turned wood base, amber light. A hand-made piece.",
      de: "Die mobile Version des Zylinders: klares Glas, gedrechseltes Holz, bernsteinfarbenes Licht. Ein handgefertigtes Stück.",
    },
  },
  {
    id: "eclairage-salon",
    category: "eclairage",
    image: lampeSalon.url,
    tag: hfbkTag,
    name: {
      fr: "Lampe Cylindre N°3 — Salon",
      en: "Cylinder Lamp No. 3 — Living Room",
      de: "Zylinderleuchte Nr. 3 — Wohnzimmer",
    },
    description: {
      fr: "La même silhouette posée dans un salon : le filament diffuse une lumière basse et feutrée sur le verre et le bois.",
      en: "The same silhouette placed in a living room: the filament casts a low, soft glow over glass and wood.",
      de: "Dieselbe Silhouette im Wohnzimmer: Der Faden wirft ein gedämpftes, warmes Licht auf Glas und Holz.",
    },
  },
];

/** Categories that already have at least one product. */
export const categoriesWithProducts = new Set(products.map((p) => p.category));
