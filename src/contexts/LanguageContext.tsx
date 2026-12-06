import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "fr" | "en" | "de";

const translations = {
  nav: {
    home: { fr: "Accueil", en: "Home", de: "Startseite" },
    services: { fr: "Services", en: "Services", de: "Leistungen" },
    portfolio: { fr: "Inspirations", en: "Inspirations", de: "Inspirationen" },
    about: { fr: "À propos", en: "About", de: "Über uns" },
    contact: { fr: "Contact", en: "Contact", de: "Kontakt" },
    videos: { fr: "Recherches", en: "Research", de: "Forschung" },
    products: { fr: "Produits", en: "Products", de: "Produkte" },
  },
  hero: {
    subtitle: { fr: "MAISON DE DESIGN — Dakar, Sénégal", en: "MAISON DE DESIGN — Dakar, Senegal", de: "MAISON DE DESIGN — Dakar, Senegal" },
    line1: { fr: "Une Maison", en: "A House", de: "Ein Haus" },
    line2: { fr: "du", en: "of", de: "für" },
    line3: { fr: "design", en: "Design", de: "Design" },
    desc: {
      fr: "Intérieurs, communication visuelle et costumes pour hommes : trois univers, un même regard pour révéler votre identité.",
      en: "Interiors, visual communication and men’s suits: three worlds, one creative vision to express your identity.",
      de: "Innenräume, visuelle Kommunikation und Herrenanzüge: drei Welten, eine kreative Vision, die Ihre Identität zum Ausdruck bringt.",
    },
    cta1: { fr: "Prendre Rendez-vous", en: "Book a Consultation", de: "Beratung buchen" },
    cta2: { fr: "Nos Compétences", en: "Our Skills", de: "Unsere Kompetenzen" },
  },
  services: {
    subtitle: { fr: "Trois univers, une même exigence", en: "Three worlds, one standard of excellence", de: "Drei Welten, ein Anspruch" },
    title: { fr: "Nos", en: "Our", de: "Unsere" },
    titleHighlight: { fr: "Services", en: "Services", de: "Leistungen" },
    items: [
      {
        title: { fr: "Revêtements de sol et design d’intérieur", en: "Flooring & interior design", de: "Bodenbeläge & Raumgestaltung" },
        description: {
          fr: "Du choix du carrelage à la conception de votre intérieur, nous composons des espaces où matériaux, lumière et volumes s’accordent avec votre mode de vie.",
          en: "From tile selection to interior concepts, we create spaces where materials, light and proportions harmonize with your way of life.",
          de: "Von der Fliesenauswahl bis zum Raumkonzept gestalten wir Räume, in denen Materialien, Licht und Proportionen mit Ihrem Lebensstil harmonieren.",
        },
        offerings: [
          { fr: "Conseil en carrelage, sols et sélection des matériaux", en: "Tile, flooring and material selection advice", de: "Beratung zu Fliesen, Bodenbelägen und Materialien" },
          { fr: "Aménagement d’espace, plans et conception", en: "Space planning, plans and design", de: "Raumplanung, Pläne und Entwurf" },
          { fr: "Visualisation 3D et design luminaire", en: "3D visualization and lighting design", de: "3D-Visualisierung und Lichtdesign" },
          { fr: "Suivi de projet, de la conception à la réalisation", en: "Project support from concept to completion", de: "Projektbegleitung vom Entwurf bis zur Umsetzung" },
        ],
      },
      {
        title: { fr: "Design graphique axé sur la publicité", en: "Advertising-focused graphic design", de: "Grafikdesign für Werbung" },
        description: {
          fr: "Un regard créatif nourri par le graphisme et le design de produit, enrichi par l’intelligence artificielle pour donner à votre communication une signature distinctive.",
          en: "A creative perspective shaped by graphic and product design, enhanced by artificial intelligence to give your communication a distinctive signature.",
          de: "Ein kreativer Blick, geprägt von Grafik- und Produktdesign und ergänzt durch künstliche Intelligenz, verleiht Ihrer Kommunikation eine unverwechselbare Handschrift.",
        },
        offerings: [
          { fr: "Création de visuels et campagnes publicitaires", en: "Advertising visuals and campaigns", de: "Werbevisuals und Kampagnen" },
          { fr: "Identité visuelle et supports de communication", en: "Visual identity and communication materials", de: "Visuelle Identität und Kommunikationsmittel" },
          { fr: "Création graphique assistée par l’IA", en: "AI-assisted graphic creation", de: "KI-gestützte grafische Gestaltung" },
        ],
      },
      {
        title: { fr: "Stylisme de costumes pour hommes", en: "Men’s suit styling", de: "Stilberatung für Herrenanzüge" },
        description: {
          fr: "Un accompagnement personnel pour choisir le costume qui vous ressemble : une silhouette juste, des matières raffinées et une élégance adaptée à chaque occasion.",
          en: "Personal guidance to choose a suit that feels like you: a balanced silhouette, refined fabrics and elegance suited to every occasion.",
          de: "Persönliche Beratung für einen Anzug, der zu Ihnen passt: eine stimmige Silhouette, edle Stoffe und Eleganz für jeden Anlass.",
        },
        offerings: [
          { fr: "Conseil personnalisé en costumes pour hommes", en: "Personalized men’s suit advice", de: "Individuelle Beratung zu Herrenanzügen" },
          { fr: "Choix des coupes, tissus et couleurs", en: "Selection of cuts, fabrics and colours", de: "Auswahl von Schnitten, Stoffen und Farben" },
          { fr: "Harmonisation de la silhouette et des accessoires", en: "Coordinating silhouettes and accessories", de: "Abstimmung von Silhouette und Accessoires" },
        ],
      },
    ],
  },
  portfolio: {
    subtitle: { fr: "Portfolio", en: "Portfolio", de: "Portfolio" },
    title: { fr: "Nos", en: "Our", de: "Unsere" },
    titleHighlight: { fr: "Compétences", en: "Skills", de: "Kompetenzen" },
    items: [
      {
        title: { fr: "Villa Ngor", en: "Villa Ngor", de: "Villa Ngor" },
        category: { fr: "Résidentiel", en: "Residential", de: "Wohnbau" },
        description: {
          fr: "Une villa contemporaine surplombant l'océan, mêlant matériaux locaux et design moderne.",
          en: "A contemporary villa overlooking the ocean, blending local materials and modern design.",
          de: "Eine zeitgenössische Villa mit Meerblick, die lokale Materialien und modernes Design vereint.",
        },
      },
      {
        title: { fr: "Hôtel Teranga", en: "Hotel Teranga", de: "Hotel Teranga" },
        category: { fr: "Hôtellerie", en: "Hospitality", de: "Hotellerie" },
        description: {
          fr: "Rénovation complète d'un hôtel-boutique au cœur du Plateau, Dakar.",
          en: "Complete renovation of a boutique hotel in the heart of Plateau, Dakar.",
          de: "Komplettrenovierung eines Boutique-Hotels im Herzen von Plateau, Dakar.",
        },
      },
      {
        title: { fr: "Appartement Almadies", en: "Almadies Apartment", de: "Apartment Almadies" },
        category: { fr: "Résidentiel", en: "Residential", de: "Wohnbau" },
        description: {
          fr: "Un penthouse minimaliste avec des finitions en marbre et bois tropical.",
          en: "A minimalist penthouse with marble and tropical wood finishes.",
          de: "Ein minimalistisches Penthouse mit Marmor- und Tropenholzoberflächen.",
        },
      },
      {
        title: { fr: "Bureau Saly", en: "Saly Office", de: "Büro Saly" },
        category: { fr: "Commercial", en: "Commercial", de: "Gewerbe" },
        description: {
          fr: "Espace de coworking haut de gamme alliant productivité et élégance.",
          en: "High-end coworking space combining productivity and elegance.",
          de: "Gehobener Coworking-Space, der Produktivität und Eleganz vereint.",
        },
      },
    ],
  },
  about: {
    subtitle: { fr: "À propos", en: "About", de: "Über uns" },
    title: { fr: "L'Excellence du", en: "The Excellence of", de: "Die Exzellenz des" },
    titleHighlight: { fr: "Design Africain", en: "African Design", de: "Afrikanischen Designs" },
    p1: {
      fr: "Fondée à Hambourg et établie à Dakar, MAISON DE DESIGN — Manejousselin réunit trois univers : les revêtements de sol et le design d’intérieur, le design graphique publicitaire et le stylisme de costumes pour hommes. Un même sens du détail relie les espaces, les images et les silhouettes.",
      en: "Founded in Hamburg with an office in Dakar, MAISON DE DESIGN — Manejousselin brings together three worlds: flooring and interior design, advertising-focused graphic design and men’s suit styling. One shared attention to detail connects spaces, images and silhouettes.",
      de: "In Hamburg gegründet und mit einem Büro in Dakar verbindet MAISON DE DESIGN — Manejousselin drei Welten: Bodenbeläge und Raumgestaltung, Grafikdesign für Werbung und Stilberatung für Herrenanzüge. Ein gemeinsamer Sinn für Details verbindet Räume, Bilder und Silhouetten.",
    },
    p2: {
      fr: "Formé en graphisme et en design de produit, Moussa Mane est conseiller en costumes pour hommes, graphiste spécialisé dans l’utilisation de l’IA et expert en carrelage et revêtements de sol. Son parcours chez ANSON’S et LADAGE OELKE pour les costumes, ainsi que chez IPERCERAMICA pour les sols, nourrit une approche à la fois créative et concrète.",
      en: "With studies in graphic and product design, Moussa Mane works as a men’s suit advisor, an AI-specialist graphic designer and a tile and flooring expert. His previous experience at ANSON’S and LADAGE OELKE in menswear, and at IPERCERAMICA in flooring, informs a creative, practical approach.",
      de: "Mit einem Studium in Grafik- und Produktdesign arbeitet Moussa Mane als Berater für Herrenanzüge, als auf KI spezialisierter Grafikdesigner und als Experte für Fliesen und Bodenbeläge. Seine früheren Tätigkeiten bei ANSON’S und LADAGE OELKE im Bereich Herrenanzüge sowie bei IPERCERAMICA im Bereich Bodenbeläge prägen einen kreativen und praxisnahen Ansatz.",
    },
    cta: { fr: "En savoir plus", en: "Learn more", de: "Mehr erfahren" },
    stats: [
      { label: { fr: "Projets réalisés", en: "Projects completed", de: "Abgeschlossene Projekte" } },
      { label: { fr: "Clients satisfaits", en: "Satisfied clients", de: "Zufriedene Kunden" } },
      { label: { fr: "Années d'expérience", en: "Years of experience", de: "Jahre Erfahrung" } },
      { label: { fr: "Bureau au Sénégal", en: "Office in Senegal", de: "Büro im Senegal" } },
    ],
  },
  contact: {
    subtitle: { fr: "Contactez-nous", en: "Get in touch", de: "Kontaktieren Sie uns" },
    title: { fr: "Parlons de votre", en: "Let's talk about your", de: "Sprechen wir über Ihr" },
    titleHighlight: { fr: "Projet", en: "Project", de: "Projekt" },
    intro: {
      fr: "Chaque projet commence par une conversation. Partagez votre vision avec nous et découvrez comment MAISON DE DESIGN peut donner forme à votre projet.",
      en: "Every project begins with a conversation. Share your vision with us and discover how MAISON DE DESIGN can bring your project to life.",
      de: "Jedes Projekt beginnt mit einem Gespräch. Teilen Sie uns Ihre Vision mit und entdecken Sie, wie MAISON DE DESIGN Ihr Projekt zum Leben erwecken kann.",
    },
    nameLabel: { fr: "Votre Nom", en: "Your Name", de: "Ihr Name" },
    namePlaceholder: { fr: "Entrez votre nom", en: "Enter your name", de: "Geben Sie Ihren Namen ein" },
    emailLabel: { fr: "Adresse E-mail", en: "Email Address", de: "E-Mail-Adresse" },
    msgLabel: { fr: "Votre Message", en: "Your Message", de: "Ihre Nachricht" },
    msgPlaceholder: { fr: "Décrivez votre projet...", en: "Describe your project...", de: "Beschreiben Sie Ihr Projekt..." },
    send: { fr: "Envoyer", en: "Send", de: "Senden" },
    toast: { fr: "Merci ! Votre message a bien été envoyé.", en: "Thank you! Your message has been sent.", de: "Vielen Dank! Ihre Nachricht wurde gesendet." },
  },
} as const;

type Translations = typeof translations;

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("fr");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
