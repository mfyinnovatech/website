import * as en from "@/lib/content";

/* French content. Non-text fields (ids, urls, logos, sizes, colours) are
   inherited from the English source so the two never drift apart. */

const by = <T, K extends keyof T>(list: T[], key: K, map: Record<string, Partial<T>>) =>
  list.map((item) => ({ ...item, ...(map[String(item[key])] ?? {}) }));

export const site = {
  ...en.site,
  description:
    "MFY Innovatech est une société de logiciels, d’ERP et d’IA qui développe des produits web et mobiles sur mesure, des systèmes ERP, des solutions d’IA et de données et des animations 3D de produits pour des entreprises sur cinq continents. Elle est aussi partenaire officiel Odoo.",
  location: "À distance · Clients sur cinq continents",
  partner: { ...en.site.partner, label: "Partenaire officiel Odoo" },
};

export const services: en.Service[] = by(en.services, "slug", {
  "web-saas": {
    title: "Applications web & SaaS",
    short: "Applications web performantes et plateformes SaaS multi-tenant.",
    description:
      "Du premier schéma d’architecture à la mise en production, nous concevons et développons des applications web qui tiennent la charge réelle. Front-ends React et Next.js modernes, API typées et infrastructure qui évolue sans mauvaise surprise.",
    tags: ["Next.js", "React", "Node", "Postgres", "SaaS", "CRM", "WordPress", "WooCommerce", "Kajabi"],
  },
  mobile: {
    title: "Applications iOS & Android",
    short: "Applications mobiles natives et multiplateformes, à l’expérience fluide.",
    description:
      "Des produits mobiles qui semblent natifs sur les deux plateformes, passent les stores sans encombre et restent maintenables pendant des années. Flutter et React Native pour un code partagé, Swift et Kotlin là où cela compte.",
    tags: ["Flutter", "React Native", "Swift", "Kotlin", "App Store", "Play Store"],
  },
  "ai-data": {
    title: "IA & données",
    short: "Modèles sur mesure, pipelines de données et tableaux de bord qui répondent à de vraies questions.",
    description:
      "Nous entraînons et affinons des modèles sur vos données, préparées par une annotation et un étiquetage précis, puis nous en tirons des tableaux de bord que votre équipe consulte vraiment. Une IA concrète, mesurée à ses résultats.",
    tags: ["Entraînement de modèles", "Fine-tuning", "Intégration LLM", "Annotation de données", "Analytique", "Tableaux de bord BI"],
  },
  "erp-odoo": {
    title: "ERP & Odoo",
    short: "Partenaire officiel Odoo. Intégration, personnalisation et cohérence comptable.",
    description:
      "Intégration Odoo spécialisée pour les entreprises en croissance. Conception du plan comptable, paramétrage des taxes et des devises, modules sur mesure, intégrations tierces, et la rigueur comptable qui garde l’ensemble conforme.",
    tags: ["Partenaire officiel Odoo", "Intégration", "Modules sur mesure", "Connecteurs", "Plan comptable", "Multidevise"],
  },
  "3d": {
    title: "Animation & visualisation 3D",
    short: "Animation et modélisation de produits qui vendent avant la sortie.",
    description:
      "Animations de produits photoréalistes, visualisation industrielle et rendus phares pour vos lancements, présentations aux investisseurs et boutiques en ligne. Modélisés, éclairés et animés en interne, avec des diagonales marquées et un étalonnage froid et précis.",
    tags: ["Animation de produits", "Modélisation 3D", "Visualisation industrielle", "Films de lancement", "Rendus e-commerce"],
  },
  "automation-cloud": {
    title: "Automatisation, cloud & intégrations",
    short: "Automatisation des processus, API et infrastructure cloud pour supprimer les tâches manuelles.",
    description:
      "Nous connectons les systèmes que vous utilisez déjà. Zapier et Make pour les gains rapides, intégrations et API sur mesure pour le reste, conseil cloud pour une infrastructure sobre, sécurisée et observable. Web3 et smart contracts lorsque le besoin est réel.",
    tags: ["Zapier", "Make", "API sur mesure", "Conseil cloud", "AWS", "Smart contracts"],
  },
  "finance-ops": {
    title: "Gestion financière",
    short: "Des opérations comptables de bout en bout, alignées sur votre ERP.",
    description:
      "Suivi continu des comptes clients et fournisseurs, rapprochements bancaires, trésorerie, paie et contrôle interne, ainsi que compte de résultat, bilan et reporting de gestion mensuels. Assuré par l’équipe qui a aussi construit l’ERP où ces opérations se déroulent.",
    tags: ["Opérations comptables", "Clients / fournisseurs", "Rapprochement", "Paie", "Compte de résultat", "Reporting de gestion"],
  },
  growth: {
    title: "Croissance digitale",
    short: "Positionnement de marque, campagnes intégrées et réseaux sociaux.",
    description:
      "Positionnement stratégique de marque, campagnes marketing rapportées en chiffres et non en adjectifs, et gestion des réseaux sociaux portée par une véritable stratégie de contenu.",
    tags: ["Image de marque", "Campagnes", "Réseaux sociaux", "Stratégie de contenu"],
  },
});

const hyperbaric = { client: "Équipement médical hyperbare", category: "Animation de produit" };

export const videos: en.Video[] = by(en.videos, "id", {
  O40dgi9Vg0I: { title: "Caisson à oxygène HBOT 64D Plus", ...hyperbaric },
  Sb2qt7QJIOE: { title: "Caisson hyperbare HBOTs 64D", ...hyperbaric },
  WUbft4fIkA4: { title: "Caisson d’exercice à oxygène", ...hyperbaric },
  "1X-zlaGFwPI": { title: "Caisson à oxygène HBOT 40D", ...hyperbaric },
  X1ExjME3kSM: { title: "Caisson HBOTs 35D", ...hyperbaric },
  H3YglDR0wjk: { title: "Chaussure de performance", client: "Concept de chaussure", category: "Animation de produit" },
  ihWBj6ercZE: { title: "Complément vitaminé", client: "Santé grand public", category: "Animation de produit" },
  "NSK-yFkdTB0": { title: "Canette de boisson", client: "Emballage grand public", category: "Animation de produit" },
  "96FKrPCF6vg": { title: "Design de canette industrielle", client: "Emballage grand public", category: "Animation de produit" },
});

export const process = by(en.process, "num", {
  "01": { title: "Découvrir", text: "Une séance ciblée sur votre activité, vos systèmes actuels et le résultat attendu. Nous posons les questions difficiles avant toute estimation." },
  "02": { title: "Définir", text: "Périmètre, architecture, jalons et indicateurs de réussite écrits et validés. Si le plan change ensuite, l’estimation change avec lui, en toute transparence." },
  "03": { title: "Construire", text: "Des itérations courtes, avec un logiciel fonctionnel à chaque revue. L’avancement se voit dans le produit, pas dans des diapositives." },
  "04": { title: "Exploiter", text: "Lancer, surveiller, améliorer. Nous restons présents pendant l’exploitation, de la disponibilité à la clôture comptable." },
});

export const stats = by(en.stats, "value", {
  "50+": { label: "Projets livrés" },
  "98%": { value: "98 %", label: "Satisfaction client" },
  "9": { label: "Productions 3D publiées" },
  "4": { label: "Disciplines sous un même toit" },
});

export const videoTestimonials: en.VideoTestimonial[] = by(en.videoTestimonials, "id", {
  xQUGS2VYbKk: { role: "Chirurgien orthopédiste", topic: "Site web" },
  Q4Q_AEcwxuo: { name: "Client animation 3D", role: "Lancement de produit", topic: "Animation 3D de produit" },
  op_I8Y8tR1I: { role: "Spécialiste en médecine du sport", topic: "Site web & application mobile Flutter" },
  ovGdu7ARjcs: { role: "Cheffe d’entreprise", topic: "Site web, réseaux sociaux & marketing" },
});

export const testimonials: en.TextTestimonial[] = [
  {
    ...en.testimonials[0],
    quote: "Le souci du détail et la maîtrise technique de l’équipe MFY Innovatech sont inégalés. Elle a livré notre intégration Odoo en avance sur le calendrier et avec une précision parfaite.",
    name: "Client",
    role: "Direction des opérations (traduit de l’anglais)",
    service: "ERP Odoo",
  },
  {
    ...en.testimonials[1],
    quote: "Un atout incroyable dans tout environnement ERP et une éthique de travail remarquable. C’est un plaisir de travailler et d’apprendre avec elle.",
    role: "Développement commercial, recommandation LinkedIn pour Maryam Mehboob (traduit de l’anglais)",
    service: "ERP",
  },
  {
    ...en.testimonials[2],
    quote: "Note de 5,0 sur 5 à la fin du contrat.",
    name: "Client Upwork",
    role: "Contrat : expert Odoo pour l’entraînement d’une IA",
    service: "Odoo · IA",
  },
];

export const team: en.TeamMember[] = by(en.team, "name", {
  "Maryam Mehboob": {
    role: "Fondatrice",
    title: "Experte ERP et technologies",
    bio: "Dirige l’entreprise, son partenariat Odoo et les relations clients, et fixe le niveau d’exigence que l’équipe applique à chaque projet ERP.",
  },
  "Dr. TRA": {
    role: "Expert technique senior",
    title: "Professeur assistant & ingénieur logiciel",
    bio: "Apporte la rigueur universitaire et une pratique confirmée de l’ingénierie aux revues d’architecture, aux projets de recherche et aux standards que chaque version doit respecter.",
  },
  "Mian Farhan": {
    role: "Cofondateur",
    title: "Artiste 3D",
    bio: "Modélise, éclaire et anime les films de produits et les rendus phares du studio.",
  },
  "Minahil Fatima": {
    role: "Cofondatrice",
    title: "Analyste de données",
    bio: "Transforme les données opérationnelles et ERP en tableaux de bord, en prévisions et en décisions.",
  },
});

export const faqs = [
  {
    q: "Comment démarre un projet ?",
    a: "Par un échange sur votre activité, vos systèmes actuels et le résultat attendu. Nous validons ensuite par écrit le périmètre, les jalons et les critères de réussite avant de construire quoi que ce soit.",
  },
  {
    q: "Pouvez-vous intervenir sur notre Odoo ou notre code existant ?",
    a: "C’est souvent la meilleure option. Nous auditons l’existant, décidons avec vous de ce qu’il faut garder, et travaillons selon les besoins avec vos développeurs, votre partenaire Odoo ou votre expert-comptable.",
  },
  {
    q: "À qui appartiennent le code et les fichiers sources 3D ?",
    a: "À vous. À la livraison, vous recevez les dépôts de code, les modules Odoo et les fichiers de scènes 3D natifs, pas seulement les rendus.",
  },
  {
    q: "Que se passe-t-il si les besoins changent en cours de projet ?",
    a: "Nous vous remettons une estimation actualisée avant de poursuivre, jamais après. Chaque périmètre et chaque jalon validé est documenté avant le développement : les changements sont donc visibles et chiffrés en toute transparence.",
  },
  {
    q: "Où êtes-vous basés et quels sont vos horaires ?",
    a: "MFYINNOVATECH LLC est immatriculée aux États-Unis et travaille à distance. Nos clients sont aux États-Unis, au Canada, en Allemagne, en Grèce, en Roumanie, aux Émirats arabes unis, en Arabie saoudite, au Qatar, au Koweït, en Afrique et en Australie ; les plages horaires communes sont définies pour chaque projet.",
  },
];

export const presence = {
  ...en.presence,
  regions: by(en.presence.regions, "key", {
    usa: { name: "États-Unis", note: "Immatriculation" },
    canada: { name: "Canada", note: "Logiciel" },
    germany: { name: "Allemagne", note: "Logiciel · ERP" },
    romania: { name: "Roumanie", note: "Logiciel" },
    greece: { name: "Grèce", note: "3D · Logiciel" },
    uae: { name: "Émirats · Dubaï", note: "ERP · 3D", mapLabel: "Émirats · Arabie · Qatar · Koweït" },
    saudi: { name: "Arabie saoudite", note: "ERP" },
    qatar: { name: "Qatar", note: "Logiciel" },
    kuwait: { name: "Koweït", note: "ERP" },
    africa: { name: "Afrique", note: "Logiciel" },
    australia: { name: "Australie", note: "Logiciel · 3D" },
  }),
  more: "et de nouveaux pays chaque trimestre",
  stats: [
    { value: "5", label: "continents" },
    { value: "11+", label: "pays" },
    { value: "18h", label: "d’amplitude horaire" },
  ],
};

export const clients: en.Client[] = by(en.clients, "key", {
  ohs: { sector: "Caissons hyperbares · États-Unis" },
  tsoukas: { sector: "Chirurgie orthopédique · Grèce" },
  poulis: { sector: "Médecine du sport" },
  sportmedlab: { sector: "Équipement de soins · Roumanie" },
  heykiz: { sector: "E-commerce beauté · France" },
  naas: { sector: "Relevés aériens · États-Unis" },
  naneau: { sector: "Santé grand public · Canada" },
  killerbody: { sector: "E-commerce nutrition · Pays-Bas" },
  "corporate-fashion": { sector: "ERP Odoo · Allemagne" },
});

export const tools = en.tools;
export const featuredTools = en.featuredTools;

export const brandVideo = {
  ...en.brandVideo,
  description:
    "La plupart des entreprises fonctionnent avec des tableurs, des applications isolées et quelqu’un qui copie les données de l’un à l’autre. MFY Innovatech remplace tout cela par un système unique et synchronisé pour les ventes, le stock, les achats, la comptabilité, les RH et la paie, et développe des logiciels sur mesure, des applications iOS et Android, de l’IA, des automatisations et des animations 3D de produits photoréalistes.",
  chapters: [
    { t: 0, label: "Tableurs ou système unique" },
    { t: 21, label: "Qui nous sommes" },
    { t: 32, label: "Ce que nous construisons" },
    { t: 43, label: "Une seule base pour toute l’entreprise" },
    { t: 55, label: "Animation 3D de produits" },
    { t: 65, label: "Des clients sur cinq continents" },
    { t: 78, label: "Clients et témoignages" },
    { t: 95, label: "Notre méthode" },
    { t: 109, label: "Démarrer votre projet" },
  ],
};
