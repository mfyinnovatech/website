import type { LandingCopy } from "./landing-pages.en";

/* Market landing pages — Spanish (Spain). Facts only; no pricing, payment
   terms or VERI*FACTU dates, and no office or client claimed in Spain. */
export const landingPagesEs: Record<string, LandingCopy> = {
  "partner-odoo-espana": {
    seoTitle: "Partner Odoo España: implantación de ERP para pymes",
    metaDescription:
      "Partner oficial de Odoo para pymes en España: implantación Odoo en remoto, localización con PGC, SII y VERI*FACTU, módulos a medida y soporte.",
    eyebrow: "Partner Odoo · España",
    h1: "Tu partner Odoo en España, del primer taller al cierre contable.",
    lead: "Implantamos, personalizamos y damos soporte a Odoo en remoto para pymes españolas: ventas, stock, compras, fabricación y contabilidad en un solo ERP.",
    answer:
      "MFY Innovatech es partner oficial de Odoo y ofrece implantación Odoo en remoto a empresas de España: ventas, CRM, inventario, compras, contabilidad y fabricación en un único ERP para pymes. Configuramos la localización española de Odoo, con el plan de cuentas del PGC y compatibilidad con SII y VERI*FACTU, y comprobamos el calendario en vigor con la AEAT y con tu asesoría al definir el alcance. El alcance se redacta por fases y la primera se mantiene cerca del estándar para que arranques antes.",
    pointsLabel: "Odoo para España",
    pointsTitle: "Un partner Odoo que también entiende de contabilidad.",
    points: [
      { title: "Localización española", text: "Odoo incluye localización para España con el plan de cuentas del PGC y compatibilidad con SII. La configuramos y la probamos con tus operaciones antes del arranque." },
      { title: "VERI*FACTU sin sorpresas", text: "Odoo es compatible con VERI*FACTU. Como los plazos se han aplazado más de una vez, revisamos el calendario en vigor con la AEAT y tu asesoría al definir el alcance." },
      { title: "Alcance por fases y por escrito", text: "Aplicaciones, integraciones, datos que migrar y criterios de aceptación de cada fase, definidos antes de configurar nada." },
      { title: "Soporte tras el arranque", text: "Seguimos contigo durante el primer cierre mensual y después: nuevas aplicaciones, actualizaciones de versión y apoyo a tu equipo financiero." },
    ],
    servicesTitle: "Servicios en torno a tu Odoo.",
    faqs: [
      { q: "¿MFY Innovatech es partner oficial de Odoo?", a: "Sí. MFY Innovatech es partner oficial de Odoo: un equipo que implanta, personaliza y da soporte a Odoo para empresas de distintos países, también en Europa." },
      { q: "¿Tenéis oficina en España?", a: "No. Somos MFYINNOVATECH LLC, una empresa registrada en Estados Unidos que trabaja en remoto. Las reuniones, la formación y el soporte se hacen en línea, con un horario común acordado en cada proyecto." },
      { q: "¿En qué idioma se trabaja el proyecto?", a: "El idioma del proyecto se acuerda al principio y lo habitual es el inglés. Odoo está disponible en español, así que tu equipo puede usar la aplicación en su idioma." },
      { q: "¿Odoo cumple con VERI*FACTU y el SII?", a: "La localización española de Odoo es compatible con VERI*FACTU y con el SII. El calendario de VERI*FACTU se ha aplazado más de una vez, por eso no damos fechas: comprobamos con la AEAT y con tu asesoría qué obligaciones y plazos se aplican a tu empresa y lo reflejamos en el alcance." },
      { q: "¿Cuánto dura una implantación de Odoo?", a: "Una primera fase bien acotada suele arrancar en 8 a 14 semanas. Los plazos se alargan cuando los datos están sucios, cuando se personaliza cada proceso o cuando nadie lidera el proyecto dentro de la empresa." },
      { q: "¿Podéis haceros cargo de un Odoo implantado por otro partner?", a: "Sí. Auditamos la configuración, los datos y los desarrollos existentes, acordamos qué conservar y corregimos lo que falla antes de añadir nada nuevo." },
      { q: "¿Trabajáis con nuestra asesoría?", a: "Sí. Configuramos Odoo en coordinación con tu asesoría o auditor, que conserva la responsabilidad de las obligaciones fiscales y contables." },
    ],
  },
  "desarrollo-software-a-medida-espana": {
    seoTitle: "Desarrollo de software a medida en España",
    metaDescription:
      "Empresa de desarrollo de software a medida para empresas en España: aplicaciones web, SaaS, apps móviles, IA e integraciones, y el código es tuyo.",
    eyebrow: "Software a medida · España",
    h1: "Desarrollo de software a medida para empresas en España.",
    lead: "Aplicaciones web, plataformas SaaS, apps móviles, IA e integraciones con tu ERP, de un equipo remoto que define el alcance por escrito y te entrega el código.",
    answer:
      "MFY Innovatech es una empresa de desarrollo de software a medida que trabaja en remoto y ofrece a las empresas de España aplicaciones web, plataformas SaaS, apps iOS y Android, IA, automatización e integraciones. Definimos el alcance, la arquitectura y los hitos por escrito antes de programar, y el código es tuyo en la entrega. Como también somos partner oficial de Odoo, podemos conectar el software con tu ERP.",
    pointsLabel: "Por qué elegirnos",
    pointsTitle: "Un solo equipo responsable, del análisis a la producción.",
    points: [
      { title: "Alcance claro antes de programar", text: "Funciones, arquitectura, hitos y métricas de éxito por escrito. Si cambia el plan, recibes una estimación actualizada antes de continuar." },
      { title: "El código es tuyo", text: "En la entrega recibes los repositorios y todo lo necesario para ejecutar el software, no solo un usuario de acceso." },
      { title: "Avances que puedes probar", text: "Iteraciones cortas con software que funciona en cada revisión, para ver el progreso en el producto y no en una presentación." },
      { title: "Software y ERP conectados", text: "El mismo equipo desarrolla tu aplicación, implanta Odoo y automatiza los procesos, para que los datos se introduzcan una sola vez." },
    ],
    servicesTitle: "Qué desarrollamos para tu empresa.",
    faqs: [
      { q: "¿Tenéis oficina en España?", a: "No. Somos MFYINNOVATECH LLC, una empresa registrada en Estados Unidos que trabaja en remoto con clientes en cinco continentes, también en Europa. El horario común se acuerda en cada proyecto." },
      { q: "¿En qué idioma se lleva el proyecto?", a: "El idioma del proyecto se acuerda al principio y lo habitual es el inglés. La interfaz de tu software puede estar en español o en los idiomas que necesiten tus usuarios." },
      { q: "¿Cuándo conviene el software a medida y cuándo uno estándar?", a: "Lo estándar conviene cuando tu proceso es común y la herramienta lo cubre sin rodeos. El software a medida compensa cuando tu proceso es lo que te diferencia, o cuando tu equipo pierde tiempo pasando datos entre herramientas que no encajan." },
      { q: "¿Cuánto cuesta desarrollar software a medida?", a: "Depende de los roles de usuario, las pantallas, las integraciones y lo que ya exista. Acordamos el alcance y los hitos por escrito para que sepas qué se va a construir antes de empezar." },
      { q: "¿Qué tecnologías utilizáis?", a: "Sobre todo React y Next.js, Node y Postgres para web, Flutter, React Native, Swift y Kotlin para móvil, y Python para modelos y datos. El stack se elige en el alcance escrito, con sus motivos." },
      { q: "¿Podéis integrar el software con nuestro ERP?", a: "Sí. Desarrollamos integraciones y API a medida con ERP, CRM, e-commerce y bancos. Como partner oficial de Odoo, también creamos módulos a medida para Odoo." },
      { q: "¿Cómo empezamos?", a: "Envía el formulario de contacto o escríbenos por correo o WhatsApp. La primera conversación trata de tu negocio y tus objetivos, y el alcance se acuerda por escrito antes de construir nada." },
    ],
  },
};
