import * as en from "@/lib/content";

/* German content. Non-text fields (ids, urls, logos, sizes, colours) are
   inherited from the English source so the two never drift apart. */

const by = <T, K extends keyof T>(list: T[], key: K, map: Record<string, Partial<T>>) =>
  list.map((item) => ({ ...item, ...(map[String(item[key])] ?? {}) }));

export const site = {
  ...en.site,
  description:
    "MFY Innovatech ist ein Unternehmen für Software, ERP und KI: individuelle Web- und Mobile-Produkte, ERP-Systeme, KI- und Datenlösungen sowie 3D-Produktanimation für Unternehmen auf fünf Kontinenten. Außerdem sind wir offizieller Odoo-Partner.",
  location: "Remote-first · Kunden auf fünf Kontinenten",
  partner: { ...en.site.partner, label: "Offizieller Odoo-Partner" },
};

export const services: en.Service[] = by(en.services, "slug", {
  "web-saas": {
    title: "Web- & SaaS-Produkte",
    short: "Leistungsstarke Webanwendungen und mandantenfähige SaaS-Plattformen.",
    description:
      "Vom ersten Architekturdiagramm bis zum Produktivbetrieb entwickeln wir Webanwendungen, die echter Last standhalten. Moderne Frontends mit React und Next.js, typisierte APIs und eine Infrastruktur, die ohne Überraschungen skaliert.",
    tags: ["Next.js", "React", "Node", "Postgres", "SaaS", "CRM", "WordPress", "WooCommerce", "Kajabi"],
  },
  mobile: {
    title: "iOS- & Android-Apps",
    short: "Native und plattformübergreifende Apps mit reibungsloser Bedienung.",
    description:
      "Mobile Produkte, die sich auf beiden Plattformen nativ anfühlen, ohne Drama in die Stores kommen und über Jahre wartbar bleiben. Flutter und React Native für eine gemeinsame Codebasis, Swift und Kotlin, wo es darauf ankommt.",
    tags: ["Flutter", "React Native", "Swift", "Kotlin", "App Store", "Play Store"],
  },
  "ai-data": {
    title: "KI & Daten",
    short: "Eigene Modelle, Datenpipelines und Dashboards für echte Fragen.",
    description:
      "Wir trainieren und optimieren Modelle mit Ihren Daten, bereiten diese durch präzise Annotation sauber auf und machen daraus Dashboards, die Ihr Team wirklich öffnet. Praxistaugliche KI, gemessen an Ergebnissen.",
    tags: ["Modelltraining", "Fine-Tuning", "LLM-Integration", "Datenannotation", "Analytics", "BI-Dashboards"],
  },
  "erp-odoo": {
    title: "ERP & Odoo",
    short: "Offizieller Odoo-Partner. Einführung, Anpassung und Buchhaltung aus einem Guss.",
    description:
      "Spezialisierte Odoo-Einführung für wachsende Unternehmen. Kontenplan, Steuern und Mehrwährung, individuelle Module, Anbindung von Drittsystemen und die buchhalterische Sorgfalt, damit alles regelkonform bleibt.",
    tags: ["Offizieller Odoo-Partner", "Einführung", "Individuelle Module", "Schnittstellen", "Kontenplan", "Mehrwährung"],
  },
  "3d": {
    title: "3D-Animation & Visualisierung",
    short: "Produktanimation und Modellierung, die vor der Auslieferung verkauft.",
    description:
      "Fotorealistische Produktanimationen, Industrievisualisierung und Hero-Renderings für Markteinführung, Investorenpräsentation und E-Commerce. Im eigenen Haus modelliert, beleuchtet und animiert, mit starken Diagonalen und kühlem, präzisem Look.",
    tags: ["Produktanimation", "3D-Modellierung", "Industrievisualisierung", "Launch-Filme", "E-Commerce-Renderings"],
  },
  "automation-cloud": {
    title: "Automatisierung, Cloud & Schnittstellen",
    short: "Automatisierte Abläufe, APIs und Cloud-Infrastruktur statt Handarbeit.",
    description:
      "Wir verbinden die Systeme, die Sie bereits nutzen. Zapier und Make für schnelle Erfolge, individuelle Schnittstellen und APIs für den Rest und Cloud-Beratung, die Ihre Infrastruktur schlank, sicher und transparent hält. Web3 und Smart Contracts, wenn der Bedarf echt ist.",
    tags: ["Zapier", "Make", "Individuelle APIs", "Cloud-Beratung", "AWS", "Smart Contracts"],
  },
  "finance-ops": {
    title: "Finanzprozesse",
    short: "Durchgängige Buchhaltungsprozesse, abgestimmt auf Ihr ERP.",
    description:
      "Debitoren- und Kreditorenprozesse, Bankabgleich, Cashflow, vorbereitende Lohnabrechnung und interne Kontrollen, dazu Management-Reporting. Betreut von Menschen, die auch das zugehörige ERP aufgebaut haben.",
    tags: ["Vorbereitende Buchhaltung", "Debitoren / Kreditoren", "Bankabgleich", "Lohnvorbereitung", "Auswertungen", "Management-Reporting"],
  },
  growth: {
    title: "Digitales Wachstum",
    short: "Markenpositionierung, integrierte Kampagnen und Social Media.",
    description:
      "Strategische Markenpositionierung, Marketingkampagnen, die in Zahlen statt Adjektiven berichten, und Social-Media-Betreuung mit einer Content-Strategie dahinter.",
    tags: ["Branding", "Kampagnen", "Social Media", "Content-Strategie"],
  },
});

export const videos: en.Video[] = by(en.videos, "id", {
  O40dgi9Vg0I: { title: "Sauerstoffkammer HBOT 64D Plus", client: "Hyperbare Medizintechnik", category: "Produktanimation" },
  Sb2qt7QJIOE: { title: "Überdruckkammer HBOTs 64D", client: "Hyperbare Medizintechnik", category: "Produktanimation" },
  WUbft4fIkA4: { title: "Sauerstoff-Trainingskammer", client: "Hyperbare Medizintechnik", category: "Produktanimation" },
  "1X-zlaGFwPI": { title: "Sauerstoffkammer HBOT 40D", client: "Hyperbare Medizintechnik", category: "Produktanimation" },
  X1ExjME3kSM: { title: "Kammer HBOTs 35D", client: "Hyperbare Medizintechnik", category: "Produktanimation" },
  H3YglDR0wjk: { title: "Performance-Schuh", client: "Schuhkonzept", category: "Produktanimation" },
  ihWBj6ercZE: { title: "Vitaminpräparat", client: "Consumer Health", category: "Produktanimation" },
  "NSK-yFkdTB0": { title: "Getränkedose", client: "Verbraucherverpackung", category: "Produktanimation" },
  "96FKrPCF6vg": { title: "Industrielles Dosendesign", client: "Verbraucherverpackung", category: "Produktanimation" },
});

export const process = by(en.process, "num", {
  "01": { title: "Verstehen", text: "Ein fokussiertes Gespräch über Ihr Geschäft, Ihre bestehenden Systeme und das gewünschte Ergebnis. Wir stellen die schwierigen Fragen, bevor wir etwas schätzen." },
  "02": { title: "Festlegen", text: "Umfang, Architektur, Meilensteine und Erfolgskennzahlen schriftlich vereinbart. Ändert sich der Plan später, ändert sich die Schätzung offen mit." },
  "03": { title: "Umsetzen", text: "Kurze Iterationen mit lauffähiger Software bei jedem Review. Den Fortschritt sehen Sie im Produkt, nicht in einer Statuspräsentation." },
  "04": { title: "Betreiben", text: "Live gehen, überwachen, verbessern. Wir bleiben in der Betriebsphase dabei, von der Verfügbarkeit bis zum Monatsabschluss." },
});

export const stats = by(en.stats, "value", {
  "50+": { label: "Umgesetzte Projekte" },
  "98%": { label: "Kundenzufriedenheit" },
  "9": { label: "Veröffentlichte 3D-Filme" },
  "4": { label: "Fachgebiete unter einem Dach" },
});

export const videoTestimonials: en.VideoTestimonial[] = by(en.videoTestimonials, "id", {
  xQUGS2VYbKk: { role: "Orthopädischer Chirurg", topic: "Website" },
  Q4Q_AEcwxuo: { name: "Kunde für 3D-Animation", role: "Markteinführung", topic: "3D-Produktanimation" },
  op_I8Y8tR1I: { role: "Spezialist für Sportmedizin", topic: "Website & Flutter-App" },
  ovGdu7ARjcs: { role: "Unternehmerin", topic: "Website, Social Media & Marketing" },
});

export const testimonials: en.TextTestimonial[] = [
  {
    ...en.testimonials[0],
    quote: "Die Liebe zum Detail und das technische Können des Teams von MFY Innovatech sind unübertroffen. Unsere Odoo-Einführung wurde vor dem Zeitplan und mit absoluter Präzision geliefert.",
    name: "Kunde",
    role: "Operative Leitung (aus dem Englischen übersetzt)",
    service: "Odoo ERP",
  },
  {
    ...en.testimonials[1],
    quote: "Ein unglaublicher Gewinn für jedes ERP-Umfeld und eine fantastische Arbeitsmoral. Es ist eine Freude, mit ihr zu arbeiten und zu lernen.",
    role: "Business Development, LinkedIn-Empfehlung für Maryam Mehboob (aus dem Englischen übersetzt)",
    service: "ERP",
  },
  {
    ...en.testimonials[2],
    quote: "Nach Abschluss des Auftrags mit 5,0 von 5 bewertet.",
    name: "Upwork-Kunde",
    role: "Auftrag: Odoo-Experte für KI-Training (aus dem Englischen übersetzt)",
    service: "Odoo · KI",
  },
];

export const team: en.TeamMember[] = by(en.team, "name", {
  "Maryam Mehboob": {
    role: "Gründerin",
    title: "Expertin für ERP & Technologie",
    bio: "Leitet das Unternehmen, die Odoo-Partnerschaft und die Kundenbeziehungen und setzt den Standard, nach dem das Team ERP-Projekte liefert.",
  },
  "Dr. TRA": {
    role: "Leitender Technologieexperte",
    title: "Assistenzprofessor & Softwareingenieur",
    bio: "Bringt akademische Gründlichkeit und langjährige Entwicklungspraxis in Architektur-Reviews, forschungsnahe Projekte und die Standards ein, die jedes Release erfüllen muss.",
  },
  "Mian Farhan": {
    role: "Mitgründer",
    title: "3D-Artist",
    bio: "Modelliert, beleuchtet und animiert die Produktfilme und Hero-Renderings des Studios.",
  },
  "Minahil Fatima": {
    role: "Mitgründerin",
    title: "Datenanalystin",
    bio: "Macht aus Betriebs- und ERP-Daten Dashboards, Prognosen und Entscheidungen.",
  },
});

export const faqs = [
  {
    q: "Wie beginnt ein Projekt?",
    a: "Mit einem Gespräch über Ihr Geschäft, Ihre bestehenden Systeme und das gewünschte Ergebnis. Danach vereinbaren wir Umfang, Meilensteine und Erfolgskriterien schriftlich, bevor etwas entwickelt wird.",
  },
  {
    q: "Können Sie mit unserem bestehenden Odoo oder Code arbeiten?",
    a: "Oft ist das der beste Weg. Wir prüfen, was vorhanden ist, stimmen ab, was bleibt, und arbeiten bei Bedarf mit Ihren Entwicklern, Ihrem Odoo-Partner oder Ihrer Buchhaltung zusammen.",
  },
  {
    q: "Wem gehören der Code und die 3D-Quelldateien?",
    a: "Ihnen. Bei der Übergabe erhalten Sie die Repositories, die Odoo-Module und die nativen 3D-Szenendateien, nicht nur die Renderings.",
  },
  {
    q: "Was passiert, wenn sich Anforderungen im Projekt ändern?",
    a: "Sie erhalten eine aktualisierte Schätzung, bevor wir weitermachen, nie erst danach. Jeder freigegebene Umfang und Meilenstein wird vor der Umsetzung dokumentiert, sodass Änderungen sichtbar und offen kalkuliert sind.",
  },
  {
    q: "Wo sitzen Sie und wann sind Sie erreichbar?",
    a: "MFYINNOVATECH LLC ist in den USA registriert und arbeitet remote-first. Unsere Kunden sitzen in den USA, Kanada, Deutschland, Griechenland, Rumänien, den VAE, Saudi-Arabien, Katar, Kuwait, Afrika und Australien. Gemeinsame Arbeitszeiten vereinbaren wir je Projekt.",
  },
];

export const presence = {
  ...en.presence,
  regions: by(en.presence.regions, "key", {
    usa: { name: "USA", note: "Hier registriert" },
    canada: { name: "Kanada", note: "Software" },
    germany: { name: "Deutschland", note: "Software · ERP" },
    romania: { name: "Rumänien", note: "Software" },
    greece: { name: "Griechenland", note: "3D · Software" },
    uae: { name: "VAE · Dubai", note: "ERP · 3D", mapLabel: "VAE · Saudi-Arabien · Katar · Kuwait" },
    saudi: { name: "Saudi-Arabien", note: "ERP" },
    qatar: { name: "Katar", note: "Software" },
    kuwait: { name: "Kuwait", note: "ERP" },
    africa: { name: "Afrika", note: "Software" },
    australia: { name: "Australien", note: "Software · 3D" },
  }),
  more: "und jedes Quartal neue Länder",
  stats: [
    { value: "5", label: "Kontinente" },
    { value: "11+", label: "Länder" },
    { value: "18h", label: "Zeitzonenspanne" },
  ],
};

export const clients: en.Client[] = by(en.clients, "key", {
  ohs: { sector: "Überdruckkammern · USA" },
  tsoukas: { sector: "Orthopädische Chirurgie · Griechenland" },
  poulis: { sector: "Sportmedizin" },
  sportmedlab: { sector: "Therapiegeräte · Rumänien" },
  heykiz: { sector: "Beauty-E-Commerce · Frankreich" },
  naas: { sector: "Luftbildvermessung · USA" },
  naneau: { sector: "Consumer Health · Kanada" },
  killerbody: { sector: "Ernährungs-E-Commerce · Niederlande" },
  "corporate-fashion": { sector: "Odoo ERP · Deutschland" },
});

export const tools = en.tools;
export const featuredTools = en.featuredTools;

export const brandVideo = {
  ...en.brandVideo,
  description:
    "Die meisten Unternehmen arbeiten mit Tabellen, nicht verbundenen Apps und jemandem, der Daten zwischen ihnen kopiert. MFY Innovatech ersetzt das durch ein synchronisiertes System für Verkauf, Lager, Einkauf, Buchhaltung, Personal und Lohn und entwickelt Individualsoftware, iOS- und Android-Apps, KI und Automatisierung sowie fotorealistische 3D-Produktanimation.",
  chapters: [
    { t: 0, label: "Tabellen oder ein System" },
    { t: 21, label: "Wer wir sind" },
    { t: 32, label: "Was wir entwickeln" },
    { t: 43, label: "Eine Datenbank für Ihr ganzes Unternehmen" },
    { t: 55, label: "3D-Produktanimation" },
    { t: 65, label: "Kunden auf fünf Kontinenten" },
    { t: 78, label: "Kunden und Kundenstimmen" },
    { t: 95, label: "Wie wir arbeiten" },
    { t: 109, label: "Starten Sie Ihr Projekt" },
  ],
};
