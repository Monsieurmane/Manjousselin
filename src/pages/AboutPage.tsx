import { motion } from "framer-motion";
import { Award, Users, Clock, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingSocials } from "@/components/FloatingSocials";
import { useLanguage } from "@/contexts/LanguageContext";
import founderImg from "@/assets/founder-portrait.jpg";

const statIcons = [Award, Users, Clock, MapPin];
const statValues = ["20+", "20+", "6", "1"];

const AboutPage = () => {
  const { lang, t } = useLanguage();
  const a = t.about;

  const bioText = {
    fr: [
      "Je suis Moussa Mane, fondateur de Manejousselin — MAISON DE DESIGN, une Maison du design fondée à Hambourg et établie à Dakar. Mon regard relie trois univers : les revêtements de sol et le design d’intérieur, le design graphique axé sur la publicité et le stylisme de costumes pour hommes.",
      "J’ai suivi des études en graphisme et en design de produit. Cette formation nourrit une approche attentive aux formes, aux matières et à la manière dont chaque création exprime une identité, qu’il s’agisse d’un espace, d’une image ou d’une silhouette.",
      "Je travaille comme conseiller en costumes pour hommes, graphiste spécialisé dans l’utilisation de l’intelligence artificielle et expert en carrelage et revêtements de sol. Je mets ces compétences au service d’un accompagnement personnalisé, de l’intention créative aux choix concrets.",
      "Mon expérience professionnelle comprend le conseil en costumes pour hommes chez ANSON’S et LADAGE OELKE, ainsi qu’une expérience dans les revêtements de sol chez IPERCERAMICA. Ces parcours complémentaires ont affiné mon sens du détail, des matériaux et du conseil.",
      "De Hambourg à Dakar, je fais dialoguer les influences européennes et africaines. Avec plus de six années d’expérience et plus de 20 projets réalisés, ma mission est de donner forme à votre vision avec cohérence, personnalité et élégance.",
    ],
    en: [
      "I am Moussa Mane, founder of Manejousselin — MAISON DE DESIGN, a multidisciplinary design house founded in Hamburg with an office in Dakar. My perspective connects three worlds: flooring and interior design, advertising-focused graphic design and men’s suit styling.",
      "I studied graphic design and product design. This education informs an approach attentive to shapes, materials and the way each creation expresses an identity, whether it is a space, an image or a silhouette.",
      "I work as a men’s suit advisor, a graphic designer specializing in artificial intelligence and a tile and flooring expert. I bring these skills together to offer personalized guidance, from creative intent to practical choices.",
      "My previous professional experience includes men’s suit advice at ANSON’S and LADAGE OELKE, as well as flooring experience at IPERCERAMICA. These complementary experiences refined my eye for detail, materials and personal advice.",
      "From Hamburg to Dakar, I bring European and African influences into dialogue. With over six years of experience and more than 20 completed projects, my mission is to bring your vision to life with coherence, personality and elegance.",
    ],
    de: [
      "Ich bin Moussa Mane, Gründer von Manejousselin — MAISON DE DESIGN, einem multidisziplinären Designhaus, das in Hamburg gegründet wurde und ein Büro in Dakar hat. Mein Blick verbindet drei Welten: Bodenbeläge und Raumgestaltung, Grafikdesign für Werbung und Stilberatung für Herrenanzüge.",
      "Ich habe Grafikdesign und Produktdesign studiert. Diese Ausbildung prägt einen Ansatz, der Formen, Materialien und die Art berücksichtigt, wie jede Gestaltung eine Identität ausdrückt — ob Raum, Bild oder Silhouette.",
      "Ich arbeite als Berater für Herrenanzüge, als auf künstliche Intelligenz spezialisierter Grafikdesigner und als Experte für Fliesen und Bodenbeläge. Diese Kompetenzen verbinde ich zu einer individuellen Begleitung, von der kreativen Idee bis zu konkreten Entscheidungen.",
      "Zu meinen früheren beruflichen Erfahrungen gehören die Beratung zu Herrenanzügen bei ANSON’S und LADAGE OELKE sowie die Arbeit im Bereich Bodenbeläge bei IPERCERAMICA. Diese ergänzenden Erfahrungen haben meinen Blick für Details, Materialien und persönliche Beratung geschärft.",
      "Von Hamburg bis Dakar bringe ich europäische und afrikanische Einflüsse zusammen. Mit über sechs Jahren Erfahrung und mehr als 20 abgeschlossenen Projekten möchte ich Ihrer Vision mit Stimmigkeit, Persönlichkeit und Eleganz Gestalt geben.",
    ],
  };

  const experienceTitle = { fr: "Expériences professionnelles", en: "Professional experience", de: "Berufliche Erfahrung" };
  const experiences = [
    {
      company: "ANSON’S",
      role: { fr: "Conseil en costumes pour hommes", en: "Men’s suit advice", de: "Beratung zu Herrenanzügen" },
    },
    {
      company: "LADAGE OELKE",
      role: { fr: "Conseil en costumes pour hommes", en: "Men’s suit advice", de: "Beratung zu Herrenanzügen" },
    },
    {
      company: "IPERCERAMICA",
      role: { fr: "Carrelage et revêtements de sol", en: "Tiles and flooring", de: "Fliesen und Bodenbeläge" },
    },
  ];

  const pageTitle = {
    fr: "À propos",
    en: "About",
    de: "Über mich",
  };

  const founderName = "Moussa Mane";
  const founderRole = {
    fr: "Fondateur · Design, image & style",
    en: "Founder · Design, imagery & style",
    de: "Gründer · Design, Bild & Stil",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FloatingSocials />

      {/* Hero banner */}
      <section className="pt-28 md:pt-36 pb-12 md:pb-20 px-4 md:px-6">
        <div className="container max-w-6xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-primary mb-4 text-center"
          >
            {pageTitle[lang]}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl md:text-5xl lg:text-6xl font-light text-foreground text-center mb-4"
          >
            {a.title[lang]}{" "}
            <span className="italic font-display text-gradient-gold">{a.titleHighlight[lang]}</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-16 h-px line-gold mx-auto"
          />
        </div>
      </section>

      {/* Photo + Bio */}
      <section className="pb-16 md:pb-28 px-4 md:px-6">
        <div className="container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2"
            >
              <div className="relative">
                <img
                  src={founderImg}
                  alt={founderName}
                  className="w-full rounded-lg object-cover aspect-[3/4]"
                />
                <div className="absolute inset-0 rounded-lg ring-1 ring-primary/10" />
              </div>
              <div className="mt-6 text-center lg:text-left">
                <h3 className="font-heading text-xl md:text-2xl text-foreground font-light">
                  {founderName}
                </h3>
                <p className="font-body text-[10px] md:text-xs tracking-[0.2em] uppercase text-primary mt-1">
                  {founderRole[lang]}
                </p>
              </div>

              {/* Education */}
              <div className="mt-8 text-center lg:text-left">
                <p className="font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-primary mb-4">
                  {lang === "fr" ? "Formation" : lang === "de" ? "Ausbildung" : "Education"}
                </p>
                <div className="space-y-3">
                  <a
                    href="https://page.redbox.de/design-factory-international-stellt-betrieb-ein"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-body text-[10px] md:text-xs text-muted-foreground hover:text-primary transition-colors duration-300 leading-relaxed"
                  >
                    Design Factory International Hamburg — {lang === "fr" ? "Diplôme en Graphisme" : lang === "de" ? "Diplom in Grafikdesign" : "Diploma in Graphic Design"}
                  </a>
                  <a
                    href="https://www.hfbk-hamburg.de/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-body text-[10px] md:text-xs text-muted-foreground hover:text-primary transition-colors duration-300 leading-relaxed"
                  >
                    Hochschule für Bildende Künste Hamburg — Bachelor Product Design
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Bio text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-3 space-y-6"
            >
              {bioText[lang].map((paragraph, i) => (
                <p
                  key={i}
                  className="font-body text-xs md:text-sm text-muted-foreground leading-[1.8] font-light"
                >
                  {paragraph}
                </p>
              ))}

              <div className="border-t border-border pt-8">
                <h2 className="font-heading text-xl md:text-2xl text-foreground mb-6">
                  {experienceTitle[lang]}
                </h2>
                <dl className="space-y-5">
                  {experiences.map((experience) => (
                    <div key={experience.company}>
                      <dt className="font-body text-xs tracking-[0.1em] text-primary">{experience.company}</dt>
                      <dd className="mt-1 font-body text-xs md:text-sm text-muted-foreground leading-relaxed">{experience.role[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href="https://wa.me/4915568580042?text=Bonjour%20Mane%20Josselin%2C%20je%20souhaite%20en%20savoir%20plus%20sur%20vos%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-6 md:px-8 py-3 md:py-3.5 border border-primary text-primary font-body text-[10px] md:text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                {a.cta[lang]}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-16 md:pb-28 px-4 md:px-6">
        <div className="container max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border"
          >
            {a.stats.map((s, i) => {
              const Icon = statIcons[i];
              return (
                <div key={i} className="bg-background p-6 md:p-10 text-center">
                  <Icon size={24} strokeWidth={1} className="text-primary mx-auto mb-4" />
                  <p className="font-display text-3xl md:text-4xl text-foreground mb-2">{statValues[i]}</p>
                  <p className="font-body text-[10px] md:text-xs tracking-[0.15em] uppercase text-muted-foreground">
                    {s.label[lang]}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>


      <Footer />
    </div>
  );
};

export default AboutPage;
