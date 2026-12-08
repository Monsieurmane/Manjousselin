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
  /** Extra photos of the same piece, shown as thumbnails under the cover */
  gallery?: string[];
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
    id: "eclairage-hfbk",
    category: "eclairage",
    image: lampeSalon.url,
    gallery: [lampeSalon.url, lampeDuo.url, lampeStudio.url],
    tag: hfbkTag,
    name: {
      fr: "Lampe Cylindre — Série HFBK",
      en: "Cylinder Lamp — HFBK Series",
      de: "Zylinderleuchte — HFBK-Serie",
    },
    description: {
      fr: "Un seul et même projet : un cylindre de verre sur son socle de bois tourné, ampoule à filament. Une étude menée pendant mes études à la HFBK Hamburg, photographiée en situation — posée dans un salon, en duo, en version nomade.",
      en: "One and the same project: a glass cylinder on its turned wood base, filament bulb. A study made while studying at the HFBK Hamburg, photographed in situation — placed in a living room, as a duo, as a nomad version.",
      de: "Ein und dasselbe Projekt: ein Glaszylinder auf einem Sockel aus gedrechseltem Holz, Fadenlampe. Eine Studie während meines Studiums an der HFBK Hamburg, in Situationen fotografiert — im Wohnzimmer, als Duo, als mobile Version.",
    },
  },
];

/** Categories that already have at least one product. */
export const categoriesWithProducts = new Set(products.map((p) => p.category));
