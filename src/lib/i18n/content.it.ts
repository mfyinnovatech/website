import * as en from "@/lib/content";

/* Italian content. Non-text fields (ids, urls, logos, sizes, colours) are
   inherited from the English source so the two never drift apart. */

const by = <T, K extends keyof T>(list: T[], key: K, map: Record<string, Partial<T>>) =>
  list.map((item) => ({ ...item, ...(map[String(item[key])] ?? {}) }));

export const site = {
  ...en.site,
  description:
    "MFY Innovatech è una software house che realizza prodotti web e mobile su misura, sistemi ERP, soluzioni di AI e dati e animazioni 3D di prodotto per aziende in cinque continenti. È inoltre partner ufficiale Odoo.",
  location: "Remote-first · Clienti in cinque continenti",
  partner: { ...en.site.partner, label: "Partner ufficiale Odoo" },
};

export const services: en.Service[] = by(en.services, "slug", {
  "web-saas": {
    title: "Prodotti web e SaaS",
    short: "Web app ad alte prestazioni e piattaforme SaaS multi-tenant.",
    description:
      "Dal primo schema di architettura alla produzione, progettiamo e sviluppiamo web app che reggono carichi reali. Front-end moderni in React e Next.js, API tipizzate e infrastrutture che scalano senza sorprese.",
    tags: ["Next.js", "React", "Node", "Postgres", "SaaS", "CRM", "WordPress", "WooCommerce", "Kajabi"],
  },
  mobile: {
    title: "App iOS e Android",
    short: "App native e cross-platform con un’esperienza d’uso fluida.",
    description:
      "Prodotti mobile che risultano nativi su entrambe le piattaforme, arrivano negli store senza intoppi e restano manutenibili per anni. Flutter e React Native per un codice condiviso, Swift e Kotlin dove conta.",
    tags: ["Flutter", "React Native", "Swift", "Kotlin", "App Store", "Play Store"],
  },
  "ai-data": {
    title: "AI e dati",
    short: "Modelli su misura, pipeline di dati e dashboard che rispondono a domande reali.",
    description:
      "Addestriamo e ottimizziamo modelli sui vostri dati, li prepariamo con annotazione ed etichettatura accurate e li trasformiamo in dashboard che il team apre davvero. AI concreta, misurata sui risultati.",
    tags: ["Addestramento modelli", "Fine-tuning", "Integrazione LLM", "Annotazione dati", "Analytics", "Dashboard BI"],
  },
  "erp-odoo": {
    title: "ERP e Odoo",
    short: "Partner ufficiale Odoo. Implementazione, personalizzazione e allineamento contabile.",
    description:
      "Implementazione Odoo specializzata per aziende in crescita. Piano dei conti, imposte e multivaluta, moduli su misura, integrazioni con sistemi terzi e il rigore contabile che mantiene tutto conforme.",
    tags: ["Partner ufficiale Odoo", "Implementazione", "Moduli su misura", "Integrazioni", "Piano dei conti", "Multivaluta"],
  },
  "3d": {
    title: "Animazione e visualizzazione 3D",
    short: "Animazione e modellazione che vendono prima che il prodotto esca.",
    description:
      "Animazioni di prodotto fotorealistiche, visualizzazione industriale e hero render per lanci, presentazioni agli investitori ed e-commerce. Modellati, illuminati e animati internamente, con diagonali decise e una resa cromatica fredda e precisa.",
    tags: ["Animazione di prodotto", "Modellazione 3D", "Visualizzazione industriale", "Video di lancio", "Render e-commerce"],
  },
  "automation-cloud": {
    title: "Automazione, cloud e integrazioni",
    short: "Automazione dei processi, API e cloud che eliminano il lavoro manuale.",
    description:
      "Colleghiamo i sistemi che già usate. Zapier e Make per i risultati rapidi, integrazioni e API su misura per il resto, consulenza cloud per un’infrastruttura snella, sicura e monitorata. Web3 e smart contract quando il caso d’uso è reale.",
    tags: ["Zapier", "Make", "API su misura", "Consulenza cloud", "AWS", "Smart contract"],
  },
  "finance-ops": {
    title: "Finance operations",
    short: "Gestione contabile completa, allineata al vostro ERP.",
    description:
      "Gestione continuativa di crediti e debiti, riconciliazioni bancarie, flussi di cassa, paghe e controlli interni, più conto economico, stato patrimoniale e reportistica direzionale mensili. Curati da chi ha costruito anche l’ERP che li ospita.",
    tags: ["Contabilità", "Clienti / fornitori", "Riconciliazione", "Paghe", "Conto economico", "Report direzionali"],
  },
  growth: {
    title: "Crescita digitale",
    short: "Posizionamento del brand, campagne integrate e crescita social.",
    description:
      "Posizionamento strategico del brand, campagne marketing rendicontate con numeri e non con aggettivi, e gestione dei social media sostenuta da una strategia di contenuti.",
    tags: ["Branding", "Campagne", "Social media", "Content strategy"],
  },
});

export const videos: en.Video[] = by(en.videos, "id", {
  O40dgi9Vg0I: { title: "Camera a ossigeno HBOT 64D Plus", client: "Apparecchiature medicali iperbariche", category: "Animazione di prodotto" },
  Sb2qt7QJIOE: { title: "Camera iperbarica HBOTs 64D", client: "Apparecchiature medicali iperbariche", category: "Animazione di prodotto" },
  WUbft4fIkA4: { title: "Camera a ossigeno per l’esercizio fisico", client: "Apparecchiature medicali iperbariche", category: "Animazione di prodotto" },
  "1X-zlaGFwPI": { title: "Camera a ossigeno HBOT 40D", client: "Apparecchiature medicali iperbariche", category: "Animazione di prodotto" },
  X1ExjME3kSM: { title: "Camera HBOTs 35D", client: "Apparecchiature medicali iperbariche", category: "Animazione di prodotto" },
  H3YglDR0wjk: { title: "Scarpa sportiva performance", client: "Concept calzature", category: "Animazione di prodotto" },
  ihWBj6ercZE: { title: "Integratore vitaminico", client: "Salute e benessere", category: "Animazione di prodotto" },
  "NSK-yFkdTB0": { title: "Lattina per bevande", client: "Packaging di largo consumo", category: "Animazione di prodotto" },
  "96FKrPCF6vg": { title: "Design di lattina industriale", client: "Packaging di largo consumo", category: "Animazione di prodotto" },
});

export const process = by(en.process, "num", {
  "01": { title: "Analisi", text: "Una sessione mirata sulla vostra azienda, sui sistemi attuali e sul risultato che vi serve. Facciamo le domande difficili prima di stimare qualsiasi cosa." },
  "02": { title: "Definizione", text: "Perimetro, architettura, milestone e metriche di successo scritti e concordati. Se il piano cambia, la stima cambia con lui, in modo trasparente." },
  "03": { title: "Sviluppo", text: "Iterazioni brevi, con software funzionante a ogni revisione. I progressi si vedono nel prodotto, non in una presentazione." },
  "04": { title: "Gestione", text: "Lancio, monitoraggio e miglioramento. Restiamo anche nella fase operativa, dalla continuità del servizio alla chiusura contabile." },
});

export const stats = by(en.stats, "value", {
  "50+": { label: "Progetti consegnati" },
  "98%": { label: "Soddisfazione dei clienti" },
  "9": { label: "Produzioni 3D pubblicate" },
  "4": { label: "Competenze in un solo team" },
});

export const videoTestimonials: en.VideoTestimonial[] = by(en.videoTestimonials, "id", {
  xQUGS2VYbKk: { role: "Chirurgo ortopedico", topic: "Sito web" },
  Q4Q_AEcwxuo: { name: "Cliente animazione 3D", role: "Lancio di prodotto", topic: "Animazione 3D di prodotto" },
  op_I8Y8tR1I: { role: "Specialista in medicina dello sport", topic: "Sito web e app mobile Flutter" },
  ovGdu7ARjcs: { role: "Imprenditrice", topic: "Sito web, social media e marketing" },
});

export const testimonials: en.TextTestimonial[] = [
  {
    ...en.testimonials[0],
    quote:
      "L’attenzione ai dettagli e la competenza tecnica del team MFY Innovatech non hanno eguali. Hanno consegnato la nostra implementazione Odoo in anticipo sui tempi e con precisione perfetta.",
    name: "Cliente",
    role: "Responsabile operations (tradotto dall’inglese)",
    service: "Odoo ERP",
  },
  {
    ...en.testimonials[1],
    quote: "Una risorsa incredibile in qualsiasi contesto ERP, con un’etica del lavoro fantastica. È un piacere lavorare e imparare con lei.",
    role: "Business Development, raccomandazione LinkedIn per Maryam Mehboob (tradotta dall’inglese)",
    service: "ERP",
  },
  {
    ...en.testimonials[2],
    quote: "Valutazione 5,0 su 5 al completamento del contratto.",
    name: "Cliente Upwork",
    role: "Contratto: esperto Odoo per l’addestramento AI",
    service: "Odoo · AI",
  },
];

export const team: en.TeamMember[] = by(en.team, "name", {
  "Maryam Mehboob": {
    role: "Fondatrice",
    title: "Esperta di ERP e tecnologia",
    bio: "Guida l’azienda, la partnership con Odoo e le relazioni con i clienti, e definisce lo standard con cui il team consegna i progetti ERP.",
  },
  "Dr. TRA": {
    role: "Esperto tecnologico senior",
    title: "Professore assistente e ingegnere del software",
    bio: "Porta rigore accademico ed esperienza ingegneristica senior nelle revisioni di architettura, nei progetti di ricerca e negli standard che ogni release deve rispettare.",
  },
  "Mian Farhan": {
    role: "Cofondatore",
    title: "Artista 3D",
    bio: "Modella, illumina e anima i filmati di prodotto e gli hero render dello studio.",
  },
  "Minahil Fatima": {
    role: "Cofondatrice",
    title: "Data analyst",
    bio: "Trasforma i dati operativi e dell’ERP in dashboard, previsioni e decisioni.",
  },
});

export const faqs = [
  {
    q: "Come inizia un progetto?",
    a: "Con una conversazione sulla vostra azienda, sui sistemi attuali e sul risultato che vi serve. Poi concordiamo per iscritto perimetro, milestone e misure di successo, prima di sviluppare qualsiasi cosa.",
  },
  {
    q: "Potete lavorare sul nostro Odoo o sul nostro codice esistente?",
    a: "Spesso è l’opzione migliore. Analizziamo ciò che esiste, concordiamo cosa mantenere e lavoriamo a fianco dei vostri sviluppatori, del vostro partner Odoo o del vostro commercialista, secondo necessità.",
  },
  {
    q: "Di chi sono il codice e i file sorgente 3D?",
    a: "Vostri. Alla consegna ricevete i repository, i moduli Odoo e i file nativi delle scene 3D, non solo i render.",
  },
  {
    q: "Cosa succede se i requisiti cambiano a progetto avviato?",
    a: "Condividiamo una stima aggiornata prima di proseguire, mai dopo. Ogni perimetro e milestone approvati sono documentati prima dello sviluppo, così le modifiche sono visibili e quotate in modo trasparente.",
  },
  {
    q: "Dove avete sede e in quali orari lavorate?",
    a: "MFYINNOVATECH LLC è registrata negli Stati Uniti e lavora in modalità remote-first. I nostri clienti sono negli Stati Uniti, in Canada, Germania, Grecia, Romania, Emirati Arabi Uniti, Arabia Saudita, Qatar, Kuwait, Africa e Australia; le fasce orarie comuni si concordano per ogni progetto.",
  },
];

export const presence = {
  ...en.presence,
  regions: by(en.presence.regions, "key", {
    usa: { name: "Stati Uniti", note: "Sede legale" },
    canada: { name: "Canada", note: "Software" },
    germany: { name: "Germania", note: "Software · ERP" },
    romania: { name: "Romania", note: "Software" },
    greece: { name: "Grecia", note: "3D · Software" },
    uae: { name: "Emirati · Dubai", note: "ERP · 3D", mapLabel: "Emirati · Arabia Saudita · Qatar · Kuwait" },
    saudi: { name: "Arabia Saudita", note: "ERP" },
    qatar: { name: "Qatar", note: "Software" },
    kuwait: { name: "Kuwait", note: "ERP" },
    africa: { name: "Africa", note: "Software" },
    australia: { name: "Australia", note: "Software · 3D" },
  }),
  more: "e nuovi Paesi ogni trimestre",
  stats: [
    { value: "5", label: "continenti" },
    { value: "11+", label: "Paesi" },
    { value: "18h", label: "di fusi orari coperti" },
  ],
};

export const clients: en.Client[] = by(en.clients, "key", {
  ohs: { sector: "Camere iperbariche · USA" },
  tsoukas: { sector: "Chirurgia ortopedica · Grecia" },
  poulis: { sector: "Medicina dello sport" },
  sportmedlab: { sector: "Apparecchiature terapeutiche · Romania" },
  heykiz: { sector: "E-commerce beauty · Francia" },
  naas: { sector: "Rilievi aerei · USA" },
  naneau: { sector: "Salute e benessere · Canada" },
  killerbody: { sector: "E-commerce nutrizione · Paesi Bassi" },
  "corporate-fashion": { sector: "Odoo ERP · Germania" },
});

export const tools = en.tools;
export const featuredTools = en.featuredTools;

export const brandVideo = {
  ...en.brandVideo,
  description:
    "Molte aziende vivono di fogli Excel, app scollegate e qualcuno che copia i dati dall’una all’altra. MFY Innovatech li sostituisce con un unico sistema sincronizzato per vendite, magazzino, acquisti, contabilità, HR e paghe, e realizza software su misura, app iOS e Android, AI e automazione e animazioni 3D di prodotto fotorealistiche.",
  chapters: [
    { t: 0, label: "Fogli di calcolo o un unico sistema" },
    { t: 21, label: "Chi siamo" },
    { t: 32, label: "Cosa realizziamo" },
    { t: 43, label: "Un solo database per tutta l’azienda" },
    { t: 55, label: "Animazione 3D di prodotto" },
    { t: 65, label: "Clienti in cinque continenti" },
    { t: 78, label: "Clienti e testimonianze" },
    { t: 95, label: "Come lavoriamo" },
    { t: 109, label: "Avviate il vostro progetto" },
  ],
};
