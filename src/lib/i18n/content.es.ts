import * as en from "@/lib/content";

/* Spanish content. Non-text fields (ids, urls, logos, sizes, colours) are
   inherited from the English source so the two never drift apart. */

const by = <T, K extends keyof T>(list: T[], key: K, map: Record<string, Partial<T>>) =>
  list.map((item) => ({ ...item, ...(map[String(item[key])] ?? {}) }));

export const site = {
  ...en.site,
  description:
    "MFY Innovatech es una empresa de software, ERP e IA que crea productos web y móviles a medida, sistemas ERP, soluciones de IA y datos y animación 3D de producto para empresas en cinco continentes. También es partner oficial de Odoo.",
  location: "En remoto · Clientes en cinco continentes",
  partner: { ...en.site.partner, label: "Partner oficial de Odoo" },
};

export const services: en.Service[] = by(en.services, "slug", {
  "web-saas": {
    title: "Productos web y SaaS",
    short: "Aplicaciones web de alto rendimiento y plataformas SaaS multi-tenant.",
    description:
      "Del primer diagrama de arquitectura a producción, diseñamos y desarrollamos aplicaciones web que aguantan la carga real. Front-ends modernos con React y Next.js, API tipadas e infraestructura que escala sin sorpresas.",
    tags: ["Next.js", "React", "Node", "Postgres", "SaaS", "CRM", "WordPress", "WooCommerce", "Kajabi"],
  },
  mobile: {
    title: "Apps iOS y Android",
    short: "Apps móviles nativas y multiplataforma con una experiencia de usuario fluida.",
    description:
      "Productos móviles que se sienten nativos en ambas plataformas, se publican en las tiendas sin complicaciones y siguen siendo fáciles de mantener durante años. Flutter y React Native para el código compartido, Swift y Kotlin donde importa.",
    tags: ["Flutter", "React Native", "Swift", "Kotlin", "App Store", "Play Store"],
  },
  "ai-data": {
    title: "IA y datos",
    short: "Modelos a medida, flujos de datos y cuadros de mando que responden a preguntas reales.",
    description:
      "Entrenamos y ajustamos modelos con tus datos, los preparamos con anotación y etiquetado precisos y los convertimos en cuadros de mando que tu equipo consulta de verdad. IA práctica, medida por resultados.",
    tags: ["Entrenamiento de modelos", "Fine-tuning", "Integración de LLM", "Anotación de datos", "Analítica", "Dashboards de BI"],
  },
  "erp-odoo": {
    title: "ERP y Odoo",
    short: "Partner oficial de Odoo. Implantación, personalización y contabilidad alineada.",
    description:
      "Implantación especializada de Odoo para empresas en crecimiento. Diseño del plan de cuentas, configuración de impuestos y multidivisa, módulos a medida, integraciones con terceros y la disciplina contable para que todo cumpla la normativa.",
    tags: ["Partner oficial de Odoo", "Implantación", "Módulos a medida", "Integraciones", "Plan de cuentas", "Multidivisa"],
  },
  "3d": {
    title: "Animación y visualización 3D",
    short: "Animación y modelado que venden el producto antes de que salga al mercado.",
    description:
      "Animaciones de producto fotorrealistas, visualización industrial y renders principales para lanzamientos, presentaciones a inversores y e-commerce. Modelados, iluminados y animados por nuestro equipo, con diagonales marcadas y un acabado de color frío y preciso.",
    tags: ["Animación de producto", "Modelado 3D", "Visualización industrial", "Vídeos de lanzamiento", "Renders para e-commerce"],
  },
  "automation-cloud": {
    title: "Automatización, cloud e integraciones",
    short: "Automatización de procesos, API e infraestructura cloud que eliminan el trabajo manual.",
    description:
      "Conectamos los sistemas que ya utilizas. Zapier y Make para mejoras rápidas, integraciones y API a medida para el resto, y consultoría cloud para mantener una infraestructura ligera, segura y observable. Web3 y contratos inteligentes cuando el caso de uso es real.",
    tags: ["Zapier", "Make", "API a medida", "Consultoría cloud", "AWS", "Contratos inteligentes"],
  },
  "finance-ops": {
    title: "Operaciones financieras",
    short: "Operaciones contables de principio a fin, alineadas con tu ERP.",
    description:
      "Gestión continua de cobros y pagos, conciliaciones bancarias, tesorería, nóminas y controles internos, además de cuenta de resultados, balance e informes de gestión mensuales. A cargo del equipo que también construyó el ERP donde viven.",
    tags: ["Contabilidad", "Cobros y pagos", "Conciliación", "Nóminas", "Cuenta de resultados", "Informes de gestión"],
  },
  growth: {
    title: "Crecimiento digital",
    short: "Posicionamiento de marca, campañas integradas y crecimiento en redes sociales.",
    description:
      "Posicionamiento estratégico de marca, campañas de marketing que se miden en cifras y no en adjetivos, y gestión de redes sociales con una estrategia de contenidos detrás.",
    tags: ["Branding", "Campañas", "Redes sociales", "Estrategia de contenidos"],
  },
});

export const videos: en.Video[] = by(en.videos, "id", {
  O40dgi9Vg0I: { title: "Cámara de oxígeno HBOT 64D Plus", client: "Equipos médicos hiperbáricos", category: "Animación de producto" },
  Sb2qt7QJIOE: { title: "Cámara hiperbárica HBOTs 64D", client: "Equipos médicos hiperbáricos", category: "Animación de producto" },
  WUbft4fIkA4: { title: "Cámara de ejercicio con oxígeno", client: "Equipos médicos hiperbáricos", category: "Animación de producto" },
  "1X-zlaGFwPI": { title: "Cámara de oxígeno HBOT 40D", client: "Equipos médicos hiperbáricos", category: "Animación de producto" },
  X1ExjME3kSM: { title: "Cámara HBOTs 35D", client: "Equipos médicos hiperbáricos", category: "Animación de producto" },
  H3YglDR0wjk: { title: "Zapatilla de alto rendimiento", client: "Concepto de calzado", category: "Animación de producto" },
  ihWBj6ercZE: { title: "Suplemento vitamínico", client: "Salud de consumo", category: "Animación de producto" },
  "NSK-yFkdTB0": { title: "Lata de bebida", client: "Packaging de consumo", category: "Animación de producto" },
  "96FKrPCF6vg": { title: "Diseño de lata industrial", client: "Packaging de consumo", category: "Animación de producto" },
});

export const process = by(en.process, "num", {
  "01": { title: "Descubrir", text: "Una sesión centrada en tu negocio, tus sistemas actuales y el resultado que necesitas. Hacemos las preguntas difíciles antes de estimar nada." },
  "02": { title: "Definir", text: "Alcance, arquitectura, hitos y métricas de éxito, por escrito y acordados. Si el plan cambia después, la estimación cambia con él, con total transparencia." },
  "03": { title: "Construir", text: "Iteraciones cortas con software que funciona en cada revisión. Ves el avance en el producto, no en una presentación de seguimiento." },
  "04": { title: "Operar", text: "Lanzar, supervisar y mejorar. Seguimos contigo en la fase operativa, desde la disponibilidad hasta el cierre contable." },
});

export const stats = by(en.stats, "value", {
  "50+": { label: "Proyectos entregados" },
  "98%": { label: "Satisfacción de los clientes" },
  "9": { label: "Producciones 3D publicadas" },
  "4": { label: "Disciplinas en un solo equipo" },
});

export const videoTestimonials: en.VideoTestimonial[] = by(en.videoTestimonials, "id", {
  xQUGS2VYbKk: { role: "Cirujano ortopédico", topic: "Sitio web" },
  Q4Q_AEcwxuo: { name: "Cliente de animación 3D", role: "Lanzamiento de producto", topic: "Animación 3D de producto" },
  op_I8Y8tR1I: { role: "Especialista en medicina deportiva", topic: "Sitio web y app móvil en Flutter" },
  ovGdu7ARjcs: { role: "Empresaria", topic: "Sitio web, redes sociales y marketing" },
});

export const testimonials: en.TextTestimonial[] = [
  {
    ...en.testimonials[0],
    quote: "La atención al detalle y la destreza técnica del equipo de MFY Innovatech son inigualables. Entregaron nuestra implantación de Odoo antes de lo previsto y con una precisión perfecta.",
    name: "Cliente",
    role: "Responsable de operaciones, traducido del inglés",
    service: "Odoo ERP",
  },
  {
    ...en.testimonials[1],
    quote: "Un activo increíble en cualquier entorno ERP y una ética de trabajo fantástica. Es un placer trabajar y aprender con ella.",
    role: "Desarrollo de negocio, recomendación en LinkedIn para Maryam Mehboob, traducida del inglés",
    service: "ERP",
  },
  {
    ...en.testimonials[2],
    quote: "Valoración de 5,0 sobre 5 al finalizar el contrato.",
    name: "Cliente de Upwork",
    role: "Contrato: experto en Odoo para entrenamiento de IA",
    service: "Odoo · IA",
  },
];

export const team: en.TeamMember[] = by(en.team, "name", {
  "Maryam Mehboob": {
    role: "Fundadora",
    title: "Experta en ERP y tecnología",
    bio: "Dirige la empresa, la relación con Odoo como partner y el trato con los clientes, y marca el nivel con el que el equipo entrega los proyectos de ERP.",
  },
  "Dr. TRA": {
    role: "Experto sénior en tecnología",
    title: "Profesor adjunto e ingeniero de software",
    bio: "Aporta rigor académico y experiencia sénior de ingeniería a las revisiones de arquitectura, los desarrollos basados en investigación y los estándares que debe cumplir cada versión.",
  },
  "Mian Farhan": {
    role: "Cofundador",
    title: "Artista 3D",
    bio: "Modela, ilumina y anima los vídeos de producto y los renders principales del estudio.",
  },
  "Minahil Fatima": {
    role: "Cofundadora",
    title: "Analista de datos",
    bio: "Convierte los datos operativos y del ERP en cuadros de mando, previsiones y decisiones.",
  },
});

export const faqs = [
  {
    q: "¿Cómo empieza un proyecto?",
    a: "Con una conversación sobre tu negocio, tus sistemas actuales y el resultado que necesitas. Después acordamos por escrito el alcance, los hitos y los criterios de éxito antes de construir nada.",
  },
  {
    q: "¿Podéis trabajar sobre nuestro Odoo o nuestro código actual?",
    a: "A menudo es la mejor opción. Auditamos lo que existe, acordamos qué conservar y trabajamos junto a tus ingenieros, tu partner de Odoo o tu contable, según haga falta.",
  },
  {
    q: "¿De quién son el código y los archivos fuente 3D?",
    a: "Tuyos. En la entrega recibes los repositorios, los módulos de Odoo y los archivos nativos de las escenas 3D, no solo los renders.",
  },
  {
    q: "¿Qué pasa si los requisitos cambian a mitad de proyecto?",
    a: "Compartimos una estimación actualizada antes de continuar, nunca después. Cada alcance e hito aprobado queda documentado antes de construir, así que los cambios son visibles y se valoran con transparencia.",
  },
  {
    q: "¿Dónde estáis y qué horario tenéis?",
    a: "MFYINNOVATECH LLC está registrada en Estados Unidos y trabaja en remoto. Tenemos clientes en EE. UU., Canadá, Alemania, Grecia, Rumanía, Emiratos Árabes Unidos, Arabia Saudí, Catar, Kuwait, África y Australia, y el horario común se acuerda en cada proyecto.",
  },
];

export const presence = {
  ...en.presence,
  regions: by(en.presence.regions, "key", {
    usa: { name: "Estados Unidos", note: "Sede de registro" },
    canada: { name: "Canadá", note: "Software" },
    germany: { name: "Alemania", note: "Software · ERP" },
    romania: { name: "Rumanía", note: "Software" },
    greece: { name: "Grecia", note: "3D · Software" },
    uae: { name: "EAU · Dubái", note: "ERP · 3D", mapLabel: "EAU · Arabia Saudí · Catar · Kuwait" },
    saudi: { name: "Arabia Saudí", note: "ERP" },
    qatar: { name: "Catar", note: "Software" },
    kuwait: { name: "Kuwait", note: "ERP" },
    africa: { name: "África", note: "Software" },
    australia: { name: "Australia", note: "Software · 3D" },
  }),
  more: "y nuevos países cada trimestre",
  stats: [
    { value: "5", label: "continentes" },
    { value: "11+", label: "países" },
    { value: "18h", label: "de amplitud horaria" },
  ],
};

export const clients: en.Client[] = by(en.clients, "key", {
  ohs: { sector: "Cámaras hiperbáricas · EE. UU." },
  tsoukas: { sector: "Cirugía ortopédica · Grecia" },
  poulis: { sector: "Medicina deportiva" },
  sportmedlab: { sector: "Equipos de terapia · Rumanía" },
  heykiz: { sector: "E-commerce de belleza · Francia" },
  naas: { sector: "Topografía aérea · EE. UU." },
  naneau: { sector: "Salud de consumo · Canadá" },
  killerbody: { sector: "E-commerce de nutrición · Países Bajos" },
  "corporate-fashion": { sector: "Odoo ERP · Alemania" },
});

export const tools = en.tools;
export const featuredTools = en.featuredTools;

export const brandVideo = {
  ...en.brandVideo,
  description:
    "La mayoría de las empresas funcionan con hojas de cálculo, aplicaciones inconexas y alguien que copia datos de una a otra. MFY Innovatech lo sustituye por un único sistema sincronizado para ventas, inventario, compras, contabilidad, RR. HH. y nóminas, y crea software a medida, apps iOS y Android, IA y automatización, y animación 3D fotorrealista de producto.",
  chapters: [
    { t: 0, label: "Hojas de cálculo frente a un solo sistema" },
    { t: 21, label: "Quiénes somos" },
    { t: 32, label: "Qué construimos" },
    { t: 43, label: "Una base de datos para toda tu empresa" },
    { t: 55, label: "Animación 3D de producto" },
    { t: 65, label: "Clientes en cinco continentes" },
    { t: 78, label: "Clientes y testimonios" },
    { t: 95, label: "Cómo trabajamos" },
    { t: 109, label: "Empieza tu proyecto" },
  ],
};
