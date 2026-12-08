import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ImageIcon, MessageCircle, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  productCategories,
  products,
  categoriesWithProducts,
  type Product,
} from "@/data/products";

const WHATSAPP = "4915568580042";

const copy = {
  all: { fr: "Tout", en: "All", de: "Alle" },
  soon: { fr: "Photo à venir", en: "Photo coming soon", de: "Foto folgt" },
  onRequest: { fr: "Prix sur demande", en: "Price on request", de: "Preis auf Anfrage" },
  contact: { fr: "Nous contacter", en: "Contact us", de: "Kontakt" },
  comingSoonTitle: { fr: "Bientôt disponible…", en: "Coming soon…", de: "Demnächst verfügbar…" },
  comingSoonBody: {
    fr: "Nous préparons actuellement cette sélection : les pièces sont en cours de sourcing et de shooting photo. Écrivez-nous et nous vous préviendrons dès l'arrivée des premiers modèles.",
    en: "We are currently preparing this selection: the pieces are being sourced and photographed. Write to us and we will let you know as soon as the first models arrive.",
    de: "Wir bereiten diese Auswahl derzeit vor: Die Stücke werden ausgesucht und fotografiert. Schreiben Sie uns, und wir informieren Sie, sobald die ersten Modelle eintreffen.",
  },
  comingSoonCta: { fr: "Prévenez-moi", en: "Notify me", de: "Benachrichtigen Sie mich" },
};

const waLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

const ComingSoon = ({ categories }: { categories?: string[] }) => {
  const { lang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="border border-border bg-secondary/30 px-6 py-14 md:px-12 md:py-20 text-center flex flex-col items-center"
    >
      <Sparkles size={28} strokeWidth={1} className="text-primary/70 mb-6" />
      <h3 className="font-heading text-2xl md:text-3xl text-foreground mb-5">
        {copy.comingSoonTitle[lang]}
      </h3>
      <div className="w-16 h-px line-gold mx-auto mb-6" />
      <p className="max-w-xl font-body text-xs md:text-sm text-muted-foreground leading-relaxed font-light mb-7">
        {copy.comingSoonBody[lang]}
      </p>
      {categories && categories.length > 0 && (
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground/80 mb-8 max-w-3xl leading-relaxed">
          {categories.join("  ·  ")}
        </p>
      )}
      <a
        href={waLink(
          lang === "en"
            ? "Hello Mane Josselin, I would like to be informed about your upcoming products."
            : lang === "de"
              ? "Hallo Mane Josselin, ich möchte über Ihre kommenden Produkte informiert werden."
              : "Bonjour Mane Josselin, je souhaite être informé(e) de vos prochains produits.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 border border-primary/60 text-primary font-body text-[10px] tracking-[0.2em] uppercase px-6 py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
      >
        <MessageCircle size={13} strokeWidth={1.5} />
        {copy.comingSoonCta[lang]}
      </a>
    </motion.div>
  );
};

const ProductCard = ({ p, index }: { p: Product; index: number }) => {
  const { lang } = useLanguage();
  const shots = p.gallery && p.gallery.length > 1 ? p.gallery : [];
  const [shot, setShot] = useState(0);
  const cover = shots[shot] ?? p.image;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.04 }}
      className="group border border-border bg-background hover:border-primary/40 transition-colors duration-500 flex flex-col"
    >
      {/* Image slot */}
      <div className="aspect-[4/5] bg-secondary/40 flex flex-col items-center justify-center gap-2 overflow-hidden relative">
        {cover ? (
          <img
            key={cover}
            src={cover}
            alt={p.name[lang]}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <>
            <ImageIcon size={26} strokeWidth={1} className="text-primary/50" />
            <span className="font-body text-[9px] tracking-[0.2em] uppercase text-muted-foreground">
              {copy.soon[lang]}
            </span>
          </>
        )}
        {p.tag && (
          <span className="absolute top-3 left-3 font-body text-[9px] tracking-[0.2em] uppercase text-primary-foreground bg-foreground/70 backdrop-blur-sm px-3 py-1.5">
            {p.tag[lang]}
          </span>
        )}
        {shots.length > 1 && (
          <span className="absolute bottom-3 right-3 font-body text-[9px] tracking-[0.2em] uppercase text-primary-foreground bg-foreground/60 backdrop-blur-sm px-2.5 py-1">
            {shot + 1} / {shots.length}
          </span>
        )}
      </div>

      {/* Extra photos of the same piece */}
      {shots.length > 1 && (
        <div className="flex gap-2 px-5 pt-4 md:px-6">
          {shots.map((s, i) => (
            <button
              key={s}
              type="button"
              onClick={() => setShot(i)}
              aria-label={`${p.name[lang]} — ${i + 1}`}
              aria-current={i === shot}
              className={`h-12 w-12 md:h-14 md:w-14 overflow-hidden border transition-all duration-300 ${
                i === shot
                  ? "border-primary"
                  : "border-border opacity-50 hover:opacity-100 hover:border-primary/50"
              }`}
            >
              <img src={s} alt="" loading="lazy" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="p-5 md:p-6 flex flex-col flex-1">
        <h3 className="font-heading text-base md:text-lg text-foreground mb-2">{p.name[lang]}</h3>
        <p className="font-body text-xs text-muted-foreground leading-relaxed font-light mb-4 flex-1">
          {p.description[lang]}
        </p>
        <p className="font-body text-[11px] tracking-[0.15em] uppercase text-primary mb-4">
          {p.price ?? copy.onRequest[lang]}
        </p>
        <a
          href={waLink(`Bonjour Mane Josselin, je suis intéressé(e) par : ${p.name[lang]}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-primary/60 text-primary font-body text-[10px] tracking-[0.2em] uppercase py-2.5 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          <MessageCircle size={13} strokeWidth={1.5} />
          {copy.contact[lang]}
        </a>
      </div>
    </motion.article>
  );
};

export const ProductsGrid = () => {
  const { lang } = useLanguage();
  const [active, setActive] = useState<string>("all");

  const list = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.category === active)),
    [active],
  );

  const pendingCategories = useMemo(
    () => productCategories.filter((c) => !categoriesWithProducts.has(c.id)).map((c) => c.label[lang]),
    [lang],
  );

  return (
    <section className="pb-20 md:pb-32 px-4 md:px-6">
      <div className="container max-w-7xl mx-auto">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-14">
          {[{ id: "all", label: copy.all }, ...productCategories.map((c) => ({ id: c.id, label: c.label }))].map(
            (c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`font-body text-[10px] md:text-xs tracking-[0.15em] uppercase px-3 md:px-4 py-2 border transition-all duration-300 ${
                  active === c.id
                    ? "border-primary text-primary bg-primary/5"
                    : "border-border text-muted-foreground hover:text-primary hover:border-primary/50"
                }`}
              >
                {c.label[lang]}
              </button>
            ),
          )}
        </div>

        {/* Empty category → coming soon note */}
        {list.length === 0 ? (
          <ComingSoon />
        ) : (
          <>
            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {list.map((p, i) => (
                <ProductCard key={p.id} p={p} index={i} />
              ))}
            </div>

            {/* Everything else is still being prepared */}
            {active === "all" && pendingCategories.length > 0 && (
              <div className="mt-10 md:mt-14">
                <ComingSoon categories={pendingCategories} />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
