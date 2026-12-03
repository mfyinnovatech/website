import type { ServicePageCopy } from "./service-pages.en";

/* Individual service pages — Spanish (Spain). Mirrors service-pages.en.ts. */
export const servicePagesEs: Record<string, ServicePageCopy> = {
  "web-saas": {
    seoTitle: "Desarrollo de software a medida",
    metaDescription:
      "Desarrollo de software a medida: aplicaciones web y plataformas SaaS con React y Next.js, API tipadas e infraestructura que escala sin sorpresas.",
    h1: "Desarrollo de software a medida que aguanta la carga real.",
    lead: "Diseñamos y desarrollamos aplicaciones web y plataformas SaaS multi-tenant, del primer diagrama de arquitectura a producción, y seguimos ahí para operarlas.",
    answer:
      "MFY Innovatech es una empresa de desarrollo de software a medida que crea aplicaciones web y plataformas SaaS para empresas en crecimiento. Trabajamos con React, Next.js, Node y Postgres, definimos el alcance y la arquitectura por escrito antes de programar y entregamos los repositorios al final del proyecto.",
    fit: [
      "Las hojas de cálculo o las herramientas estándar se te han quedado cortas y necesitas software adaptado a tu proceso.",
      "Vas a lanzar un producto SaaS y necesitas una arquitectura multi-tenant desde el primer día.",
      "Ya tienes código y necesitas un equipo que lo amplíe, lo estabilice o lo rehaga.",
    ],
    deliverables: [
      { title: "Aplicaciones web", text: "Herramientas internas, portales y aplicaciones para clientes con acceso por roles, desarrolladas con React y Next.js." },
      { title: "Plataformas SaaS", text: "Arquitectura multi-tenant, suscripciones y onboarding, pensados para escalar del primer cliente al número mil." },
      { title: "API e integraciones", text: "API tipadas que conectan tu producto con pasarelas de pago, ERP, CRM y las herramientas que tu equipo ya utiliza." },
      { title: "Webs y e-commerce", text: "Webs corporativas rápidas y tiendas online con WordPress, WooCommerce, Kajabi o un desarrollo propio en Next.js." },
      { title: "Infraestructura y soporte", text: "Hosting, monitorización y despliegues configurados para que el software siga siendo rápido y esté disponible tras el lanzamiento." },
    ],
    faqs: [
      { q: "¿Cuánto cuesta desarrollar software a medida?", a: "Depende del alcance: roles de usuario, pantallas, integraciones y lo que ya exista. Primero acordamos el alcance y los hitos por escrito, para que sepas exactamente qué se va a construir antes de empezar." },
      { q: "¿Qué tecnologías utilizáis?", a: "Sobre todo React y Next.js en el front-end, Node y Postgres en el back-end, y WordPress o WooCommerce cuando encaja mejor un sitio de contenidos. El stack se elige en el alcance escrito, con sus motivos." },
      { q: "¿De quién es el código?", a: "Tuyo. En la entrega recibes los repositorios y todo lo necesario para ejecutar el software, no solo un usuario de acceso." },
      { q: "¿Podéis haceros cargo de un proyecto existente?", a: "Muchas veces, sí. Primero auditamos el código, acordamos qué conservar y qué corregir, y luego trabajamos en iteraciones cortas con software que funciona en cada revisión." },
    ],
  },
  mobile: {
    seoTitle: "Desarrollo de apps iOS y Android",
    metaDescription:
      "Desarrollo de apps iOS y Android nativas y multiplataforma con Flutter, React Native, Swift y Kotlin, desde la primera versión hasta su publicación y mejora.",
    h1: "Apps iOS y Android que se sienten nativas en ambas plataformas.",
    lead: "Diseñamos, desarrollamos y publicamos apps móviles que llegan a App Store y Google Play sin complicaciones y son fáciles de mantener durante años.",
    answer:
      "MFY Innovatech desarrolla apps iOS y Android con Flutter y React Native para compartir un mismo código, y con Swift y Kotlin cuando el código nativo importa. Nos encargamos del diseño, el desarrollo, la publicación en las tiendas y las actualizaciones, y el código fuente es tuyo.",
    fit: [
      "Necesitas una app para iOS y Android sin pagar dos equipos.",
      "Tus clientes, tu plantilla o tus equipos de campo tienen que trabajar desde el móvil.",
      "Tienes una app que necesita rehacerse, nuevas funciones o un equipo que la mantenga.",
    ],
    deliverables: [
      { title: "Apps multiplataforma", text: "Un único código en Flutter o React Native que funciona en iOS y Android con aspecto y comportamiento nativos." },
      { title: "Funciones nativas", text: "Swift y Kotlin para cámara, pagos, modo sin conexión, notificaciones y todo lo que la plataforma hace mejor." },
      { title: "Backend y paneles de gestión", text: "Las API, bases de datos y paneles que hay detrás de la app, para que gestiones usuarios y contenido por tu cuenta." },
      { title: "Publicación en las tiendas", text: "Fichas en App Store y Google Play, envíos a revisión y gestión de versiones." },
      { title: "Mantenimiento y actualizaciones", text: "Actualizaciones del sistema operativo, nuevas funciones y monitorización tras el lanzamiento, para que la app siga funcionando cuando cambien los móviles." },
    ],
    faqs: [
      { q: "Flutter, React Native o nativo: ¿qué me conviene?", a: "Para la mayoría de las apps de empresa, Flutter o React Native cubren ambas plataformas con un solo código y menor coste. Recomendamos Swift o Kotlin nativos cuando la app depende mucho de las funciones del dispositivo o del rendimiento, y explicamos la elección en el alcance escrito." },
      { q: "¿Cuánto se tarda en desarrollar una app?", a: "Depende de las pantallas, las integraciones y el backend. Tras la fase de análisis recibes hitos con fechas en el alcance escrito y una versión funcional para probar en cada revisión." },
      { q: "¿Publicáis la app en las tiendas?", a: "Sí. Preparamos las fichas, las enviamos a revisión y gestionamos las versiones en App Store y Google Play con tus propias cuentas de desarrollador." },
      { q: "¿De quién son la app y su código?", a: "Tuyos. En la entrega recibes los repositorios y los recursos de las tiendas, y las apps permanecen en tus cuentas de desarrollador." },
    ],
  },
  "ai-data": {
    seoTitle: "Soluciones de IA y datos para empresas",
    metaDescription:
      "Modelos de IA, integración de LLM, anotación de datos y cuadros de mando de BI que responden a preguntas reales de negocio. IA práctica, medida por resultados.",
    h1: "IA y datos que responden a preguntas reales de negocio.",
    lead: "Entrenamos y ajustamos modelos con tus datos, los preparamos como es debido y los convertimos en cuadros de mando que tu equipo consulta de verdad.",
    answer:
      "MFY Innovatech desarrolla soluciones prácticas de IA y datos: modelos a medida y ajustados, integración de grandes modelos de lenguaje, anotación y etiquetado de datos, y cuadros de mando de inteligencia de negocio. Empezamos por un proceso medible, mantenemos la aprobación humana en todo lo que modifique tus registros y medimos el resultado frente a la cifra acordada al principio.",
    fit: [
      "Tienes datos en el ERP, el CRM o en hojas de cálculo, pero no ves con claridad qué dicen.",
      "Quieres IA para una tarea concreta, como leer documentos o prever la demanda, no como una moda.",
      "Necesitas datos de entrenamiento bien etiquetados para un modelo que estás creando.",
    ],
    deliverables: [
      { title: "Entrenamiento y ajuste de modelos", text: "Modelos entrenados o ajustados con tus propios datos para clasificación, previsión y extracción." },
      { title: "Integración de LLM", text: "Funciones basadas en grandes modelos de lenguaje dentro de tu software y tu ERP, con aprobaciones y trazabilidad." },
      { title: "Anotación y etiquetado de datos", text: "Etiquetado preciso y coherente de textos, imágenes y documentos para entrenar y evaluar modelos." },
      { title: "Analítica y cuadros de mando", text: "Cuadros de mando sobre un único conjunto de datos limpio, para que todos los departamentos lean las mismas cifras." },
      { title: "Captura de documentos", text: "Facturas de proveedor, recibos y pedidos leídos automáticamente y preparados como borrador para que los revise una persona." },
    ],
    faqs: [
      { q: "¿Por dónde debería empezar una empresa con la IA?", a: "Por un proceso y una cifra, como el tiempo de tramitación de las facturas de proveedor o el error de previsión. Limpia los datos que hay detrás, lanza una primera versión, mídela durante un mes y pasa al siguiente proceso." },
      { q: "¿Es seguro dejar que la IA modifique los datos de la empresa?", a: "Solo con supervisión humana. La IA redacta, sugiere y avisa; una persona concreta aprueba todo lo que cambie datos maestros, genere asientos o mueva stock." },
      { q: "¿Podéis añadir IA a nuestro ERP actual?", a: "Sí. Trabajamos junto al ERP a través de su API, para que siga siendo la única fuente de verdad y los modelos puedan sustituirse cuando lleguen otros mejores." },
      { q: "¿Ofrecéis la anotación de datos por separado?", a: "Sí. Etiquetamos y preparamos conjuntos de datos para equipos que entrenan sus propios modelos, con criterios acordados y controles de calidad." },
    ],
  },
  "erp-odoo": {
    seoTitle: "Implantación de ERP · Partner oficial Odoo",
    metaDescription:
      "Implantación de ERP para empresas en crecimiento con un partner oficial de Odoo: contabilidad, multidivisa, módulos a medida, integraciones y formación.",
    h1: "Una implantación de ERP en la que confiará tu equipo financiero.",
    lead: "Diseñamos, implantamos y gestionamos sistemas ERP para empresas en crecimiento, con la disciplina contable para que cumplan la normativa. Como partner oficial de Odoo, implantamos Odoo donde encaja.",
    answer:
      "MFY Innovatech implanta sistemas ERP para empresas en crecimiento: mapa de procesos, plan de cuentas e impuestos, multidivisa, migración de datos, módulos a medida, integraciones y formación por roles. Somos partner oficial de Odoo, redactamos un alcance por fases antes de configurar nada y mantenemos la primera fase cerca del estándar para que arranques antes.",
    fit: [
      "Ventas, stock y contabilidad viven en herramientas separadas y alguien las cuadra a mano.",
      "El cierre mensual lleva semanas en lugar de días.",
      "Ya tienes un ERP, pero se configuró mal y nadie se fía de las cifras.",
    ],
    deliverables: [
      { title: "Análisis y mapa de procesos", text: "Tus procesos, sistemas y datos analizados antes de configurar nada, con un alcance por fases y por escrito." },
      { title: "Configuración contable", text: "Plan de cuentas, impuestos y multidivisa, a cargo de personas que cierran contabilidades." },
      { title: "Migración de datos", text: "Clientes, proveedores, productos, facturas pendientes y saldos de stock migrados, depurados y conciliados." },
      { title: "Módulos a medida e integraciones", text: "Solo donde el estándar no encaja: aprobaciones, informes y conexiones con bancos, e-commerce y herramientas existentes." },
      { title: "Formación y soporte al arranque", text: "Formación por roles con tus propios datos, un plan de transición y soporte durante el primer cierre mensual." },
    ],
    faqs: [
      { q: "¿Sois partner oficial de Odoo?", a: "Sí. MFY Innovatech es partner oficial de Odoo y la mayoría de nuestros proyectos de ERP son implantaciones de Odoo. Lo recomendamos cuando encaja con tu negocio y lo decimos cuando no." },
      { q: "¿Cuánto dura una implantación de ERP?", a: "Una primera fase bien acotada suele arrancar en 8 a 14 semanas. Los plazos se alargan cuando los datos están sucios, cuando se personaliza cada proceso o cuando nadie lidera el proyecto dentro de la empresa." },
      { q: "¿Podéis arreglar un ERP mal implantado?", a: "Muchas veces es el mejor punto de partida. Auditamos lo que existe, acordamos qué conservar y corregimos la configuración, los datos y los informes antes de añadir nada nuevo." },
      { q: "¿Trabajáis con documentos en varios idiomas y varias divisas?", a: "Sí. Configuramos documentos en varios idiomas, multidivisa y precisión decimal antes de registrar cualquier operación." },
    ],
  },
  "3d": {
    seoTitle: "Estudio de animación 3D de producto",
    metaDescription:
      "Animación 3D de producto fotorrealista, modelado y visualización industrial para lanzamientos, inversores y e-commerce, todo hecho por nuestro equipo.",
    h1: "Animación 3D que vende el producto antes de que salga al mercado.",
    lead: "Vídeos de producto fotorrealistas, visualización industrial y renders principales para lanzamientos, presentaciones a inversores y tiendas online, modelados, iluminados y animados por nuestro equipo.",
    answer:
      "MFY Innovatech es un estudio de animación 3D de producto. Modelamos, iluminamos y animamos productos en Blender para crear vídeos de lanzamiento, animaciones explicativas, visualizaciones industriales y renders para e-commerce. Hemos publicado nueve producciones hasta ahora, de cámaras médicas hiperbáricas a packaging de consumo, y recibes los archivos nativos de las escenas, no solo los renders.",
    fit: [
      "Vas a lanzar un producto que aún no se ha fabricado o que es difícil de grabar.",
      "Necesitas mostrar cómo funciona por dentro una máquina o un dispositivo médico.",
      "Quieres imágenes de producto coherentes y con calidad de estudio para tu tienda y tus anuncios.",
    ],
    deliverables: [
      { title: "Vídeos de animación de producto", text: "Vídeos explicativos y de lanzamiento con movimientos de cámara, materiales e iluminación diseñados en torno al producto." },
      { title: "Modelado 3D", text: "Modelos precisos a partir de archivos CAD, planos o fotos de referencia." },
      { title: "Visualización industrial", text: "Secciones y despieces que muestran cómo funciona un equipo por dentro." },
      { title: "Renders para e-commerce", text: "Imágenes principales y vistas giratorias con un mismo estilo de estudio para cada producto." },
      { title: "Archivos fuente", text: "Archivos nativos de las escenas 3D entregados con los renders, para que los cambios futuros no empiecen de cero." },
    ],
    faqs: [
      { q: "¿Qué necesitáis para empezar una animación 3D?", a: "Lo ideal son archivos CAD, pero también sirven planos, fotos de referencia o una muestra física. Acordamos los planos, el estilo y la duración en un breve briefing antes de modelar." },
      { q: "¿Podéis animar un producto que aún no existe?", a: "Sí. La mayoría de nuestros vídeos muestran productos antes del lanzamiento o en torno a él, a partir de archivos de ingeniería y referencias de diseño." },
      { q: "¿Recibimos los archivos 3D?", a: "Sí. En la entrega recibes los archivos nativos de las escenas, además de los vídeos e imágenes renderizados." },
      { q: "¿Con qué sectores trabajáis?", a: "Hasta ahora, equipos médicos, salud de consumo, calzado y packaging. El mismo proceso sirve para cualquier producto físico." },
    ],
  },
  "automation-cloud": {
    seoTitle: "Automatización de procesos e integraciones",
    metaDescription:
      "Automatización de procesos, API a medida y consultoría cloud para conectar tus sistemas y eliminar el trabajo manual con Zapier, Make, n8n y AWS.",
    h1: "Automatización e integraciones que eliminan el trabajo manual.",
    lead: "Conectamos los sistemas que ya utilizas, automatizamos los traspasos entre ellos y mantenemos una infraestructura cloud ligera, segura y observable.",
    answer:
      "MFY Innovatech automatiza procesos e integra sistemas de negocio: mejoras rápidas con Zapier, Make y n8n, API a medida donde los conectores estándar no llegan, y consultoría cloud en AWS y otras plataformas. El objetivo es un único flujo de datos entre tus herramientas, introducidos una sola vez, con cada automatización documentada y monitorizada.",
    fit: [
      "Tu equipo teclea a diario los mismos datos en varias herramientas.",
      "Tu ERP, tu CRM, tu tienda y tus herramientas de pago no se hablan entre sí.",
      "Tu infraestructura o tu factura cloud ha crecido sin que nadie se responsabilice de ella.",
    ],
    deliverables: [
      { title: "Automatización de procesos", text: "Automatizaciones con Zapier, Make y n8n para aprobaciones, avisos, informes y traspasos." },
      { title: "Integraciones y API a medida", text: "Conexiones fiables entre tu ERP, CRM, e-commerce, bancos y sistemas internos." },
      { title: "Consultoría cloud", text: "Revisiones de arquitectura, costes y seguridad, e infraestructura en AWS y otras nubes." },
      { title: "Monitorización y documentación", text: "Cada automatización registrada, con alertas y documentada, para que siga funcionando cuando cambien las personas." },
      { title: "Contratos inteligentes", text: "Web3 y contratos inteligentes cuando el caso de uso es real." },
    ],
    faqs: [
      { q: "Zapier, Make, n8n o código a medida: ¿qué conviene?", a: "Las herramientas no-code son la forma más rápida de automatizar flujos sencillos. Cuando crece el volumen, se complica la lógica o los datos son sensibles, una integración a medida es más barata de operar y más fácil de controlar. Recomendamos la opción adecuada para cada proceso." },
      { q: "¿Podéis conectar nuestro ERP con la tienda online?", a: "Sí. Pedidos, stock, clientes y facturas pueden sincronizarse entre la tienda y el ERP para no teclear nada dos veces." },
      { q: "¿Qué pasa si falla una automatización?", a: "Los registros y las alertas hacen visible el fallo de inmediato, y cada flujo está documentado para que nosotros o tu equipo podamos corregirlo rápido." },
      { q: "¿Trabajáis con nuestro proveedor cloud actual?", a: "Sí. Revisamos lo que tienes hoy y mejoramos costes, seguridad y monitorización en la plataforma que ya utilizas." },
    ],
  },
  "finance-ops": {
    seoTitle: "Operaciones financieras y contabilidad",
    metaDescription:
      "Contabilidad, cobros y pagos, conciliación bancaria, nóminas e informes de gestión mensuales, dentro de tu ERP y con el equipo que lo implanta.",
    h1: "Operaciones financieras con un equipo que conoce tu ERP.",
    lead: "Operaciones contables continuas y alineadas con tu ERP, de los cobros y pagos al cierre mensual y los informes de gestión que salen de él.",
    answer:
      "MFY Innovatech gestiona las operaciones financieras de empresas en crecimiento: contabilidad, cobros y pagos, conciliaciones bancarias, tesorería, nóminas, controles internos y cuenta de resultados, balance e informes de gestión mensuales. Como el mismo equipo implanta sistemas ERP, la contabilidad se lleva dentro de tu ERP y el mes se cierra con registros que ya existen.",
    fit: [
      "Necesitas una contabilidad fiable sin contratar un equipo interno completo.",
      "El cierre mensual llega tarde o las cifras no cuadran.",
      "Tienes un ERP nuevo y quieres que la contabilidad se lleve bien en él desde el primer día.",
    ],
    deliverables: [
      { title: "Contabilidad", text: "Asientos diarios, facturas de proveedor y facturas de cliente registrados con precisión en tu ERP." },
      { title: "Cobros y pagos", text: "Facturas emitidas y con seguimiento, pagos a proveedores programados y vencimientos bajo control." },
      { title: "Conciliación bancaria y tesorería", text: "Movimientos bancarios conciliados cada mes y una tesorería visible antes de que sea un problema." },
      { title: "Nóminas y controles internos", text: "Nóminas tramitadas a tiempo, con aprobaciones y controles que resisten una auditoría." },
      { title: "Informes de gestión", text: "Cuenta de resultados, balance e informes de gestión mensuales con los que tu dirección puede actuar." },
    ],
    faqs: [
      { q: "¿Trabajáis dentro de nuestro ERP?", a: "Sí. Llevamos la contabilidad en tu ERP, así que los informes salen de los mismos registros que crea el resto de la empresa. Si la configuración contable de tu ERP necesita arreglos, también nos encargamos." },
      { q: "¿Qué informes recibimos cada mes?", a: "Una cuenta de resultados, un balance y los informes de gestión acordados contigo, entregados tras cada cierre mensual." },
      { q: "¿Podéis poner al día una contabilidad atrasada?", a: "Sí. Primero conciliamos y corregimos los periodos anteriores, y después pasamos a un cierre mensual regular." },
      { q: "¿Sustituís a nuestra asesoría?", a: "Gestionamos el día a día y trabajamos junto a tu contable, asesoría o auditor, que conserva la responsabilidad de las presentaciones legales." },
    ],
  },
  growth: {
    seoTitle: "Marketing digital y crecimiento de marca",
    metaDescription:
      "Posicionamiento de marca, campañas de marketing integradas y gestión de redes sociales con estrategia de contenidos, medidas en cifras y no en adjetivos.",
    h1: "Crecimiento digital medido en cifras, no en adjetivos.",
    lead: "Posicionamiento de marca, campañas integradas y gestión de redes sociales con una estrategia de contenidos detrás, del mismo equipo que crea tu web y tu producto.",
    answer:
      "MFY Innovatech ofrece servicios de crecimiento digital: posicionamiento de marca, campañas de marketing integradas, gestión de redes sociales y estrategia de contenidos. Las campañas se planifican en torno a objetivos medibles y se reportan en cifras y, como el mismo equipo crea webs, apps y vídeos 3D de producto, el contenido y el producto se diseñan juntos.",
    fit: [
      "Tienes un buen producto, pero tu marca y tu mensaje no están claros.",
      "Tus redes sociales están activas, pero no traen clientes.",
      "Vas a lanzar un producto y necesitas que la web, las imágenes y la campaña funcionen juntas.",
    ],
    deliverables: [
      { title: "Posicionamiento de marca", text: "Un mensaje, un público y una dirección visual claros que te diferencian." },
      { title: "Campañas integradas", text: "Campañas en buscadores, redes sociales y correo electrónico, con objetivos acordados antes del lanzamiento." },
      { title: "Gestión de redes sociales", text: "Planificación, contenido y gestión de comunidad en los canales que usan tus clientes." },
      { title: "Estrategia de contenidos", text: "Un plan de contenidos en torno a lo que preguntan tus clientes, con imágenes 3D de producto incluidas." },
      { title: "Informes", text: "Informes periódicos de alcance, leads y ventas, con lo que conviene cambiar después." },
    ],
    faqs: [
      { q: "¿Qué canales gestionáis?", a: "Los que usan tus clientes, normalmente Instagram, LinkedIn, Facebook y Meta Ads, recogidos en un plan de canales acordado al principio." },
      { q: "¿Cómo medís los resultados?", a: "Acordamos objetivos como leads, ventas o registros antes del lanzamiento e informamos sobre ellos, no solo sobre los «me gusta»." },
      { q: "¿También podéis crear la web y las imágenes?", a: "Sí. El mismo equipo crea webs, apps y vídeos 3D de producto, así que las campañas y el contenido se diseñan juntos." },
      { q: "¿Trabajáis con pequeñas empresas?", a: "Sí. Gestionamos web, redes sociales y marketing de forma conjunta, tanto para pequeños negocios como para equipos más grandes." },
    ],
  },
};
