import trendsSage from "@/assets/research/tendances-2027-sauge.jpeg.asset.json";
import trendsClay from "@/assets/research/tendances-2027-terre-cuite.jpeg.asset.json";
import trendsMineral from "@/assets/research/tendances-2027-mineral.jpeg.asset.json";
import imgSchema from "@/assets/article-ceramique-schema.png";
import imgTerrasse from "@/assets/article-ceramique-terrasse.jpg";
import imgTexture from "@/assets/article-ceramique-texture.jpg";

export interface Article {
  slug: string;
  title: { fr: string; en: string; de: string };
  subtitle: { fr: string; en: string; de: string };
  date: string;
  readTime: { fr: string; en: string; de: string };
  cover: string;
  images: { src: string; alt: { fr: string; en: string; de: string } }[];
  content: { fr: string; en: string; de: string };
  sources: { label: string; url: string }[];
}

export const articles: Article[] = [
  {
      "slug": "tendances-carrelage-2027",
      "title": {
          "fr": "Les 10 tendances carrelage qui vont dominer l’architecture d’intérieur en 2027",
          "en": "The 10 tile trends set to shape interior architecture in 2027",
          "de": "Die 10 Fliesentrends für die Innenarchitektur 2027"
      },
      "subtitle": {
          "fr": "Synthèse prospective : matières, couleurs et systèmes architecturaux, de Cersaie à Marmomac.",
          "en": "A forward-looking study of materials, colours and architectural systems, from Cersaie to Marmomac.",
          "de": "Eine Zukunftsstudie zu Materialien, Farben und architektonischen Systemen, von Cersaie bis Marmomac."
      },
      "date": "2026-12-08",
      "readTime": {
          "fr": "8 min de lecture",
          "en": "6 min read",
          "de": "6 Min. Lesezeit"
      },
      "cover": trendsSage.url,
      "images": [
          {
              "src": trendsSage.url,
              "alt": {
                  "fr": "Illustration — salle de bain vert sauge, reliefs cannelés et continuité minérale.",
                  "en": "Illustration — sage-green bathroom, fluted reliefs and mineral continuity.",
                  "de": "Illustration — salbeigrünes Badezimmer, gerillte Reliefs und mineralische Kontinuität."
              }
          },
          {
              "src": trendsClay.url,
              "alt": {
                  "fr": "Illustration — petits formats terre cuite, joints graphiques et chaleur artisanale.",
                  "en": "Illustration — small terracotta tiles, graphic grout and artisanal warmth.",
                  "de": "Illustration — kleine Terrakottafliesen, grafische Fugen und handwerkliche Wärme."
              }
          },
          {
              "src": trendsMineral.url,
              "alt": {
                  "fr": "Illustration — calme minéral, terrazzo clair et surfaces sculpturales.",
                  "en": "Illustration — mineral calm, light terrazzo and sculptural surfaces.",
                  "de": "Illustration — mineralische Ruhe, heller Terrazzo und skulpturale Oberflächen."
              }
          }
      ],
      "content": {
          "fr": "Synthèse prospective issue des grands salons internationaux (Cersaie 2026 à Bologne, Marmomac) et des analyses des bureaux de style internationaux.\n\nAprès une décennie marquée par l’hégémonie des gris froids, des surfaces ultra-lisses et du minimalisme clinique, l’univers de la céramique opère un virage majeur. Les collections dévoilées lors de la 43ᵉ édition du salon Cersaie à Bologne (septembre 2026) et les études de marché publiées pour l’année à venir dessinent une orientation claire : le carrelage ne se contente plus d’habiller une surface, il devient une matière architecturale, sensorielle et émotionnelle.\n\nVoici les 10 tendances majeures qui guideront les prescriptions des architectes, designers et particuliers en 2027.\n\n## 1. Du simple revêtement au « système » global (l’essor du Tile Drenching)\n\nC’est sans doute l’évolution structurelle la plus marquante : les fabricants ne pensent plus en termes de « carreau de sol » ou de « faïence murale », mais en systèmes architecturaux complets. Inspiré du color drenching (immersion monochrome), le tile drenching consiste à envelopper un espace — notamment les salles de bains et pièces d’eau — d’une seule et même matière céramique. Grâce aux dalles de grand format et aux pièces spéciales, le grès cérame habille désormais simultanément les sols, les murs, les vasques monoblocs, les plans de travail, les façades de mobilier et se prolonge sans rupture vers les terrasses extérieures.\n\n## 2. La revanche des petits formats et le retour du joint graphique\n\nSi les très grandes dalles conservent leur place pour structurer les volumes, 2027 signe le grand retour des petits formats (carrés 10×10 cm, briquettes allongées, formats bejmat ou mosaïques). Loin de chercher à dissimuler les raccords, la mise en œuvre contemporaine assume pleinement le rythme de pose : calepinages verticaux, pose en damier subtil ou alignements graphiques. Le joint — ton sur ton pour une douceur organique ou contrasté pour souligner la géométrie — redevient un outil de dessin à part entière.\n\n## 3. Les reliefs 3D et les surfaces sculpturales\n\nLa surface plane cède du terrain face au volume. Cannelures fines, stries irrégulières, ondulations douces et motifs sculptés transforment les murs en bas-reliefs contemporains. L’objectif n’est plus de surcharger le mur par un motif imprimé, mais de laisser la lumière rasante (naturelle ou intégrée via des bandeaux LED) sculpter l’espace au fil de la journée. Des collaborations remarquées, comme la collection Faces & Figures dessinée par Faye Toogood pour Mutina, illustrent cette rencontre entre céramique industrielle et sculpture murale.\n\n## 4. Terre cuite, argile et esthétique du brut chaleureux\n\nEn réponse au tout-numérique, le design biophilique impose un retour aux matières primaires et imparfaites. La terre cuite, la terracotta et les grès à l’aspect d’argile crue s’imposent aussi bien dans les projets résidentiels que dans l’hôtellerie et la restauration. Ces collections valorisent les variations chromatiques naturelles, les bords légèrement irréguliers et un toucher mat et velouté qui ancre l’espace dans une authenticité artisanale.\n\n## 5. Pierres calcaires et travertin revisité : le « calme minéral »\n\nLa pierre naturelle reste une valeur refuge, mais son interprétation évolue vers plus de sobriété et de douceur. En 2027, on délaisse les pierres très contrastées au profit de pierres calcaires (limestone) et de travertins aux teintes lumineuses : ivoire, sable, crème, grège ou coquille d’œuf. Travaillés en grands formats carrés ou rectangulaires avec des finitions adoucies (honed), ces carrelages créent des bases minérales apaisantes, idéales pour agrandir visuellement les pièces de vie.\n\n## 6. Une palette chromatique mûre : vert sauge, brun cacao et teintes profondes\n\nLa couleur s’affirme en 2027, mais dans un registre assagi, organique et sophistiqué. Deux grandes familles dominent :\n\nLes neutres enveloppants : terracotta doux, argile, brun cacao, chocolat et taupe chaud.\n\nLes accents botaniques et minéraux profonds : le vert sauge (désigné couleur phare de 2027 par plusieurs observatoires du design), le vert olive, le céladon, mais aussi des teintes plus dramatiques comme le bordeaux lie-de-vin et le bleu pétrole.\n\n## 7. L’émail haute brillance et l’esprit zellige\n\nEn contrepoint des sols mats et minéraux, les murs se parent d’émaux ultra-brillants aux reflets profonds. Inspirées du zellige marocain et des céramiques vernissées traditionnelles (comme la collection Terralux de Marazzi ou Miniature de Marca Corona), ces pièces présentent de subtiles ondulations de surface. En crédence de cuisine, dans une niche de douche ou sur un mur d’accent, elles captent la moindre source lumineuse et apportent une vibration précieuse à la pièce.\n\n## 8. Marbres expressifs et renouveau du terrazzo vénitien\n\nLe marbre céramique s’affranchit des classiques blancs veinés de gris pour oser davantage de caractère : onyx translucides, veinages ambrés, verts profonds ou contrastes graphiques assumés utilisés comme véritables tableaux muraux. Parallèlement, le terrazzo vénitien connaît un second souffle. Réinterprété en grès cérame avec des éclats plus fins ou organiques — à l’image de la collection Egg Scape imaginée par Moooi pour ABK —, il quitte le seul domaine du sol pour habiller les murs de salles de bains.\n\n## 9. Le bois céramique sombre quitte le sol pour habiller les murs\n\nL’imitation bois se réinvente tant dans ses teintes que dans son usage. Les essences très claires cèdent la place à des bois plus denses et chaleureux : noyer, chêne fumé, bois brun profond. Surtout, les architectes d’intérieur l’utilisent désormais à la verticale — en panneaux grand format ou à l’aspect tasseaux — pour structurer une tête de lit, réchauffer l’arrière d’un meuble-vasque ou créer une atmosphère feutrée façon « hôtel de caractère ».\n\n## 10. Éco-conception, circularité et design universel\n\nAu-delà de l’esthétique, les critères techniques et environnementaux deviennent décisifs dans le choix des matériaux en 2027 :\n\nProduction responsable : selon les références citées dans cette étude, l’intégration de matières recyclées post-industrielles atteint 60 % sur de nombreuses collections phares, soutenue par des procédés de cuisson à faible empreinte carbone. Ce taux dépend de la collection et doit être confirmé dans la documentation technique du fabricant.\n\nDesign universel et sécurité invisible : le développement des douches de plain-pied (curbless showers) et de la continuité intérieur-extérieur généralise les traitements de surface antidérapants de nouvelle génération, aussi doux au toucher qu’efficaces en milieu humide.\n\n## En résumé : comment réussir ses associations en 2027 ?\n\nLa règle d’or qui se dégage des études 2027 repose sur l’équilibre entre pérennité au sol et expressivité au mur : associer une base minérale calme en grand format (pierre calcaire sable ou travertin adouci) avec un élément fort à la verticale (un panneau cannelé, une crédence en petits formats émaillés vert sauge ou un mur d’accent en noyer céramique).",
          "en": "A forward-looking synthesis drawing on the major international trade fairs — Cersaie 2026 in Bologna and Marmomac — and international design forecasts.\n\nAfter a decade dominated by cool greys, ultra-smooth surfaces and clinical minimalism, ceramics are changing direction. The collections presented at the 43rd Cersaie in September 2026 and forecasts for the coming year suggest that tiles are becoming an architectural, sensory and emotional material rather than simply a surface covering.\n\nHere are ten major trends expected to guide architects, designers and homeowners in 2027.\n\n## 1. From surface covering to a complete system: tile drenching\n\nManufacturers increasingly design complete architectural systems rather than separate floor and wall tiles. Inspired by colour drenching, tile drenching wraps a space, especially a bathroom, in one ceramic material. Large slabs and special pieces extend across floors, walls, monolithic basins, worktops and furniture fronts, continuing seamlessly onto outdoor terraces.\n\n## 2. Small formats return — and grout becomes graphic\n\nLarge slabs still structure spaces, but 10 × 10 cm squares, elongated bricks, bejmat formats and mosaics are returning. Vertical layouts, subtle checkerboards and graphic alignments make the installation rhythm visible. Tone-on-tone grout brings organic softness; contrasting grout highlights geometry. The joint becomes a design tool in its own right.\n\n## 3. Three-dimensional reliefs and sculptural surfaces\n\nFine fluting, irregular grooves, gentle waves and sculpted motifs turn walls into contemporary bas-reliefs. Rather than relying on printed patterns, these surfaces allow grazing daylight or integrated LED lighting to shape the room throughout the day. Faye Toogood’s Faces & Figures collection for Mutina illustrates this dialogue between industrial ceramics and wall sculpture.\n\n## 4. Terracotta, clay and warm raw textures\n\nBiophilic design answers our digital lives with a return to primary, imperfect materials. Terracotta and stoneware resembling raw clay appear in homes, hotels and restaurants. Natural colour variations, slightly irregular edges and a velvety matt touch give these collections an artisanal authenticity.\n\n## 5. Limestone and revisited travertine: mineral calm\n\nNatural stone remains a lasting reference, interpreted with greater restraint and softness. Strong contrasts give way to limestone and travertine in ivory, sand, cream, greige and eggshell. Large square or rectangular formats with honed finishes create calm mineral foundations and visually open up living spaces.\n\n## 6. A mature palette: sage green, cocoa brown and deep tones\n\nColour becomes more confident, yet remains organic and sophisticated. Enveloping neutrals include soft terracotta, clay, cocoa, chocolate and warm taupe. Botanical and mineral accents include sage green, olive and celadon, alongside more dramatic wine-red and petrol blue. The supplied forecasts identify sage as a key colour for 2027.\n\n## 7. High-gloss glazes and the spirit of zellige\n\nGlossy walls counterbalance matt, mineral floors. Inspired by Moroccan zellige and traditional glazed ceramics, collections such as Marazzi’s Terralux and Marca Corona’s Miniature feature subtle surface undulations. On kitchen splashbacks, in shower niches or on accent walls, they catch the smallest source of light and add a precious shimmer.\n\n## 8. Expressive marble and renewed Venetian terrazzo\n\nCeramic marble moves beyond classic white with grey veins towards translucent onyx effects, amber veining, deep greens and bold graphic contrasts used like wall paintings. Venetian terrazzo also gains new life. Reinterpreted in porcelain with finer or organic fragments, as in Moooi’s Egg Scape for ABK, it moves from floors to bathroom walls.\n\n## 9. Dark wood-effect ceramics move onto walls\n\nPale wood effects give way to walnut, smoked oak and deep warm browns. Interior designers increasingly use them vertically, as large panels or slatted effects, to structure a headboard, warm the wall behind a vanity or create the intimate atmosphere of a characterful hotel.\n\n## 10. Eco-design, circularity and universal design\n\nTechnical and environmental criteria increasingly influence material selection. The supplied study reports post-industrial recycled content reaching 60% in numerous flagship collections, supported by lower-carbon firing processes. This figure remains collection-specific and should be checked against the manufacturer’s technical documentation.\n\nStep-free showers and indoor–outdoor continuity also encourage next-generation slip-resistant finishes that remain comfortable to touch while performing in wet areas.\n\n## In summary: how to combine materials in 2027\n\nBalance lasting floors with expressive walls. Pair a calm, large-format mineral base — sandy limestone or honed travertine — with a strong vertical feature: a fluted panel, small sage-green glazed tiles on a splashback, or a walnut-effect ceramic accent wall.",
          "de": "Eine vorausschauende Synthese auf Grundlage der großen internationalen Fachmessen — Cersaie 2026 in Bologna und Marmomac — sowie internationaler Designprognosen.\n\nNach einem Jahrzehnt kühler Grautöne, glatter Oberflächen und klinischen Minimalismus verändert sich die Keramik. Die auf der 43. Cersaie im September 2026 vorgestellten Kollektionen und die Prognosen für das kommende Jahr zeigen: Fliesen werden zu einem architektonischen, sinnlichen und emotionalen Material, nicht nur zu einem Oberflächenbelag.\n\nDiese zehn Entwicklungen dürften die Entscheidungen von Architekten, Designern und Bauherren im Jahr 2027 prägen.\n\n## 1. Vom Belag zum Gesamtsystem: Tile Drenching\n\nHersteller denken zunehmend in vollständigen architektonischen Systemen statt in getrennten Boden- und Wandfliesen. Inspiriert vom Color Drenching umhüllt Tile Drenching einen Raum, besonders das Badezimmer, mit einem einzigen keramischen Material. Große Platten und Formteile verbinden Böden, Wände, monolithische Waschbecken, Arbeitsplatten und Möbelfronten bis hin zur Außenterrasse.\n\n## 2. Kleine Formate und die grafische Fuge kehren zurück\n\nGroßformatige Platten strukturieren weiterhin Räume, doch Quadrate von 10 × 10 cm, längliche Riegel, Bejmat-Formate und Mosaike gewinnen wieder an Bedeutung. Vertikale Verlegungen, dezente Schachbrettmuster und grafische Ausrichtungen machen den Verlegerhythmus sichtbar. Ton-in-Ton-Fugen wirken sanft; Kontrastfugen betonen die Geometrie. Die Fuge wird zum eigenständigen Gestaltungsmittel.\n\n## 3. Dreidimensionale Reliefs und skulpturale Oberflächen\n\nFeine Rillen, unregelmäßige Streifen, sanfte Wellen und plastische Motive verwandeln Wände in zeitgenössische Reliefs. Streifendes Tageslicht oder integrierte LED-Bänder modellieren den Raum im Tagesverlauf. Faye Toogoods Kollektion Faces & Figures für Mutina veranschaulicht die Verbindung von industrieller Keramik und Wandskulptur.\n\n## 4. Terrakotta, Ton und warme ursprüngliche Texturen\n\nBiophiles Design antwortet auf die digitale Welt mit ursprünglichen, unvollkommenen Materialien. Terrakotta und Feinsteinzeug mit der Anmutung rohen Tons prägen Wohnräume, Hotels und Restaurants. Natürliche Farbschwankungen, leicht unregelmäßige Kanten und eine samtig matte Haptik vermitteln handwerkliche Authentizität.\n\n## 5. Kalkstein und neu interpretierter Travertin: mineralische Ruhe\n\nNaturstein bleibt eine beständige Referenz, wird jedoch zurückhaltender und sanfter interpretiert. Statt starker Kontraste stehen Kalkstein und Travertin in Elfenbein, Sand, Creme, Greige und Eierschale im Vordergrund. Große quadratische oder rechteckige Formate mit geschliffenen Oberflächen schaffen beruhigende Grundlagen und lassen Wohnräume großzügiger wirken.\n\n## 6. Eine reife Farbpalette: Salbeigrün, Kakaobraun und tiefe Töne\n\nFarben werden selbstbewusster, bleiben aber organisch und anspruchsvoll. Sanfte Terrakotta-, Ton-, Kakao-, Schokoladen- und warme Taupetöne bilden die neutralen Grundlagen. Salbei, Olive und Seladon setzen botanische Akzente; Weinrot und Petrol bringen mehr Dramatik. Die bereitgestellten Prognosen nennen Salbeigrün als wichtige Farbe für 2027.\n\n## 7. Hochglänzende Glasuren und der Geist des Zellige\n\nGlänzende Wände bilden den Gegenpol zu matten mineralischen Böden. Inspiriert vom marokkanischen Zellige und traditioneller glasierter Keramik zeigen Kollektionen wie Terralux von Marazzi oder Miniature von Marca Corona sanfte Oberflächenwellen. Als Küchenrückwand, in einer Duschnische oder an einer Akzentwand fangen sie selbst kleine Lichtquellen ein.\n\n## 8. Ausdrucksstarker Marmor und erneuerter venezianischer Terrazzo\n\nKeramischer Marmor entwickelt sich über weiß-graue Klassiker hinaus: transluzente Onyx-Effekte, bernsteinfarbene Adern, tiefes Grün und grafische Kontraste werden wie Wandbilder eingesetzt. Venezianischer Terrazzo erlebt ebenfalls eine Erneuerung. Feinere oder organische Einschlüsse in Feinsteinzeug, etwa bei Mooois Egg Scape für ABK, führen ihn vom Boden an die Badezimmerwand.\n\n## 9. Dunkle Holzkeramik erobert die Wände\n\nHelle Holzoptiken weichen Nussbaum, geräucherter Eiche und tiefen warmen Brauntönen. Vertikale Großplatten oder Lamellenoptiken strukturieren Kopfteile, bringen Wärme hinter den Waschtisch und schaffen die intime Atmosphäre eines charaktervollen Hotels.\n\n## 10. Ökodesign, Kreislaufwirtschaft und universelles Design\n\nTechnische und ökologische Kriterien werden entscheidender. Die bereitgestellte Studie nennt bei zahlreichen führenden Kollektionen bis zu 60 % postindustrielle Recyclingmaterialien und CO₂-ärmere Brennverfahren. Dieser Wert ist kollektionsabhängig und sollte anhand der technischen Herstellerunterlagen geprüft werden.\n\nBodengleiche Duschen und fließende Übergänge zwischen innen und außen fördern zudem neue rutschhemmende Oberflächen, die sich angenehm anfühlen und in Nassbereichen sicher funktionieren.\n\n## Fazit: Materialien 2027 kombinieren\n\nBeständigkeit am Boden und Ausdruck an der Wand sollten im Gleichgewicht stehen. Kombinieren Sie eine ruhige, großformatige mineralische Grundlage — sandfarbenen Kalkstein oder geschliffenen Travertin — mit einem markanten vertikalen Element: einem gerillten Paneel, kleinen salbeigrünen glasierten Fliesen oder einer Akzentwand in keramischer Nussbaumoptik."
      },
      "sources": [
          {
              "label": "Cersaie — Salon international de la céramique, Bologne",
              "url": "https://www.cersaie.it/"
          },
          {
              "label": "Archiproducts — Design & Architecture Editorial",
              "url": "https://www.archiproducts.com/"
          },
          {
              "label": "Island Stone — Cersaie & Marmomac Field Notes",
              "url": "https://islandstone.com/"
          },
          {
              "label": "The Tile Shop — Design Forecast",
              "url": "https://www.tileshop.com/"
          },
          {
              "label": "Gomila Cerámica — Analyses des tendances céramiques",
              "url": "https://www.gomila-ceramica.com/"
          },
          {
              "label": "Maison Andrés — Décryptages des tendances",
              "url": "https://www.maisonandres.com/"
          },
          {
              "label": "Piastrella — Tendances carrelage",
              "url": "https://www.piastrella-carrelage.com/"
          }
      ]
  },
  {
    slug: "ceramique-habitat-afrique",
    title: {
      fr: "L'Excellence sous vos Pieds : Pourquoi le Choix de la Céramique Redéfinit l'Habitat en Afrique",
      en: "Excellence Underfoot: Why Ceramic Choices Redefine Housing in Africa",
      de: "Exzellenz unter Ihren Füßen: Warum die Wahl der Keramik das Wohnen in Afrika neu definiert",
    },
    subtitle: {
      fr: "Recherche sur les matériaux céramiques adaptés au climat africain",
      en: "Research on ceramic materials adapted to the African climate",
      de: "Forschung zu keramischen Materialien für das afrikanische Klima",
    },
    date: "2025-01-15",
    readTime: { fr: "8 min de lecture", en: "8 min read", de: "8 Min. Lesezeit" },
    cover: imgTerrasse,
    images: [
      {
        src: imgSchema,
        alt: {
          fr: "Composition technique : couches de feldspath, quartz et kaolin",
          en: "Technical composition: feldspar, quartz and kaolin layers",
          de: "Technische Zusammensetzung: Feldspat-, Quarz- und Kaolinschichten",
        },
      },
      {
        src: imgTerrasse,
        alt: {
          fr: "Terrasse bioclimatique avec carrelage clair",
          en: "Bioclimatic terrace with light tiles",
          de: "Bioklimatische Terrasse mit hellen Fliesen",
        },
      },
      {
        src: imgTexture,
        alt: {
          fr: "Gros plan sur la texture pleine masse",
          en: "Close-up of full-body texture",
          de: "Nahaufnahme der Vollkörpertextur",
        },
      },
    ],
    content: {
      fr: `Bâtir en Afrique ne se résume pas à empiler des briques ; c'est un défi permanent contre les éléments. Entre la chaleur intense du Sahel, l'humidité des zones côtières et l'abrasion constante causée par le sable, le choix de vos revêtements de sol et de murs est déterminant pour la longévité de votre investissement.

Chez Mane Josselin, nous croyons que l'esthétique ne doit jamais compromettre la performance. Voici pourquoi nos compositions céramiques sont spécifiquement pensées pour l'environnement africain.

## La Science de la Durabilité : Bien plus que de l'Argile

Un bon carreau repose sur une "triade minérale" précise : l'argile pour la forme, le quartz pour la solidité et le feldspath pour l'imperméabilité. Pour nos collections, nous privilégions des formulations riches en kaolin de haute pureté (Al₂Si₂O₅(OH)₄), garantissant une structure cristalline capable de résister aux chocs thermiques les plus violents.

Contrairement aux produits standards, nos carreaux "pleine masse" intègrent les pigments directement dans la structure. Résultat ? Même après des années d'abrasion par le sable dans les zones arides, vos sols conservent l'éclat et le motif du premier jour.

## Le Confort Thermique : Votre Allié contre la Chaleur

La climatisation coûte cher et pèse sur l'environnement. Nos solutions de carrelage exploitent l'Indice de Réflectance Solaire (SRI). En choisissant nos finitions à haute valeur L (clarté), vos surfaces réfléchissent jusqu'à 80 % du rayonnement solaire, abaissant naturellement la température intérieure de vos pièces. C'est le concept du "Cool Roof" et du sol passif : la céramique devient un bouclier thermique, pas un accumulateur de chaleur.

## Une Hygiène Irréprochable en Milieu Humide

Dans les climats tropicaux humides, la porosité est l'ennemi numéro un. Un carreau trop poreux absorbe l'eau et favorise les moisissures. Les sélections Mane Josselin affichent un taux d'absorption d'eau inférieur à 0,5 % (norme ISO 10545-3), garantissant un environnement sain, aseptique et facile à entretenir, même dans les salles de bains les plus exposées.

## Vers une Construction Responsable

Nous nous engageons dans une démarche d'économie circulaire en intégrant, dès que possible, des matériaux locaux et des composants recyclés, comme le calcin de verre, qui réduit l'énergie grise nécessaire à la cuisson. Choisir Mane Josselin, c'est soutenir une vision de l'architecture africaine souveraine et durable.

---

**Votre projet mérite une expertise à la hauteur de vos ambitions.**

Vous avez un projet de construction ou de rénovation ? Ne laissez pas le climat décider pour vous. Contactez Mane Josselin dès aujourd'hui pour une consultation personnalisée et découvrez nos collections adaptées à votre environnement.`,
      en: `Building in Africa is not just about stacking bricks; it's a permanent challenge against the elements. Between the intense heat of the Sahel, the humidity of coastal areas, and the constant abrasion caused by sand, your choice of floor and wall coverings is crucial for the longevity of your investment.

At Mane Josselin, we believe that aesthetics should never compromise performance. Here's why our ceramic compositions are specifically designed for the African environment.

## The Science of Durability: Much More Than Clay

A good tile relies on a precise "mineral triad": clay for shape, quartz for strength, and feldspar for impermeability. For our collections, we favor formulations rich in high-purity kaolin (Al₂Si₂O₅(OH)₄), ensuring a crystalline structure capable of withstanding the most violent thermal shocks.

Unlike standard products, our "full-body" tiles integrate pigments directly into the structure. The result? Even after years of sand abrasion in arid zones, your floors retain the brilliance and pattern of the first day.

## Thermal Comfort: Your Ally Against the Heat

Air conditioning is expensive and weighs on the environment. Our tiling solutions exploit the Solar Reflectance Index (SRI). By choosing our finishes with a high L value (lightness), your surfaces reflect up to 80% of solar radiation, naturally lowering the interior temperature of your rooms. This is the concept of "Cool Roof" and passive flooring: ceramics become a thermal shield, not a heat accumulator.

## Impeccable Hygiene in Humid Environments

In humid tropical climates, porosity is enemy number one. A tile that is too porous absorbs water and promotes mold. Mane Josselin selections feature a water absorption rate of less than 0.5% (ISO 10545-3 standard), ensuring a healthy, aseptic, and easy-to-maintain environment, even in the most exposed bathrooms.

## Towards Responsible Construction

We are committed to a circular economy approach by integrating, whenever possible, local materials and recycled components, such as cullet, which reduces the embodied energy required for firing. Choosing Mane Josselin means supporting a vision of sovereign and sustainable African architecture.

---

**Your project deserves expertise that matches your ambitions.**

Do you have a construction or renovation project? Don't let the climate decide for you. Contact Mane Josselin today for a personalized consultation and discover our collections adapted to your environment.`,
      de: `Bauen in Afrika bedeutet nicht nur, Steine aufeinander zu stapeln; es ist eine permanente Herausforderung gegen die Elemente. Zwischen der intensiven Hitze der Sahelzone, der Feuchtigkeit der Küstengebiete und der ständigen Abrasion durch Sand ist die Wahl Ihrer Boden- und Wandbeläge entscheidend für die Langlebigkeit Ihrer Investition.

Bei Mane Josselin glauben wir, dass Ästhetik niemals die Leistung beeinträchtigen sollte. Hier erfahren Sie, warum unsere keramischen Zusammensetzungen speziell für die afrikanische Umgebung konzipiert sind.

## Die Wissenschaft der Haltbarkeit: Viel mehr als Ton

Eine gute Fliese basiert auf einer präzisen "mineralischen Triade": Ton für die Form, Quarz für die Festigkeit und Feldspat für die Undurchlässigkeit. Für unsere Kollektionen bevorzugen wir Formulierungen, die reich an hochreinem Kaolin (Al₂Si₂O₅(OH)₄) sind, um eine kristalline Struktur zu gewährleisten, die den heftigsten Temperaturschocks standhalten kann.

Im Gegensatz zu Standardprodukten integrieren unsere "Vollkörper"-Fliesen die Pigmente direkt in die Struktur. Das Ergebnis? Selbst nach Jahren der Sandabrasion in trockenen Gebieten behalten Ihre Böden den Glanz und das Muster des ersten Tages.

## Thermischer Komfort: Ihr Verbündeter gegen die Hitze

Klimaanlagen sind teuer und belasten die Umwelt. Unsere Fliesenlösungen nutzen den Solar Reflectance Index (SRI). Durch die Wahl unserer Oberflächen mit hohem L-Wert (Helligkeit) reflektieren Ihre Oberflächen bis zu 80 % der Sonnenstrahlung und senken so auf natürliche Weise die Innentemperatur Ihrer Räume. Dies ist das Konzept des "Cool Roof" und des passiven Bodens: Keramik wird zum Wärmeschild, nicht zum Wärmespeicher.

## Einwandfreie Hygiene in feuchten Umgebungen

In feuchten tropischen Klimazonen ist Porosität der Feind Nummer eins. Eine zu poröse Fliese absorbiert Wasser und fördert Schimmel. Die Mane Josselin Auswahl weist eine Wasseraufnahmerate von weniger als 0,5 % auf (Norm ISO 10545-3), die eine gesunde, aseptische und pflegeleichte Umgebung gewährleistet, selbst in den am stärksten exponierten Badezimmern.

## Auf dem Weg zum verantwortungsvollen Bauen

Wir engagieren uns für einen Kreislaufwirtschaftsansatz, indem wir wann immer möglich lokale Materialien und recycelte Komponenten wie Glasscherben integrieren, die die für das Brennen erforderliche graue Energie reduzieren. Sich für Mane Josselin zu entscheiden bedeutet, eine Vision souveräner und nachhaltiger afrikanischer Architektur zu unterstützen.

---

**Ihr Projekt verdient eine Expertise, die Ihren Ambitionen entspricht.**

Haben Sie ein Bau- oder Renovierungsprojekt? Lassen Sie nicht das Klima für Sie entscheiden. Kontaktieren Sie Mane Josselin noch heute für eine persönliche Beratung und entdecken Sie unsere Kollektionen, die an Ihre Umgebung angepasst sind.`,
    },
    sources: [
      {
        label: "Espace Aubade — Carrelage teinté dans la masse : avantages, pose et résistance",
        url: "https://www.espace-aubade.fr/guides/carrelage-teinte-dans-la-masse",
      },
    ],
  },
];
