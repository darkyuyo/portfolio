export type L = { es: string; en: string }

export type SkillGroup = { category: L; color: string; skills: string[] }

export type TimelineItem = {
  company: string
  role: L
  period: L
  description: L[]
}

export type Project = {
  name: string
  stack: string[]
  description: L
  challenge: L
  solution: L
  github?: string
  demo?: string
}

export type EducationItem = {
  institution: string
  degree: L
  period: L
}

export type CourseItem = {
  name: L
  provider: string
  year?: string
}

export type ContactItem = {
  icon: string
  label: L
  value: string
  href?: string
}

export type BookContent =
  | { type: 'about'; text: L[]; highlights: L[] }
  | { type: 'stack'; groups: SkillGroup[] }
  | { type: 'experience'; items: TimelineItem[] }
  | { type: 'projects'; items: Project[] }
  | { type: 'experimental'; items: Project[] }
  | { type: 'education'; items: EducationItem[] }
  | { type: 'courses'; items: CourseItem[] }
  | { type: 'contact'; items: ContactItem[] }

export type Book = {
  id: string
  spine: {
    titleKey: string       // i18n key
    subtitleKey: string    // i18n key
    color: string
    highlightColor: string
    thickness: number      // px width of the spine
    roman: string          // Roman numeral for visual decoration
  }
  content: BookContent
}

export const BOOKS: Book[] = [
  {
    id: 'about',
    spine: {
      titleKey: 'books.about.spineTitle',
      subtitleKey: 'books.about.spineSubtitle',
      color: '#6B2D3E',
      highlightColor: '#9B4D5E',
      thickness: 52,
      roman: 'I',
    },
    content: {
      type: 'about',
      text: [
        { es: 'Desarrollador Fullstack apasionado por construir productos que realmente marquen la diferencia. Me muevo con comodidad entre frontend y backend, creando experiencias fluidas desde la base de datos hasta el navegador.', en: 'Fullstack developer passionate about building products that truly make a difference. I thrive at the intersection of frontend and backend, crafting seamless experiences from database to browser.' },
        { es: 'Con una carrera en Ingeniería Civil en Informática de la Universidad Técnica Federico Santa María, he construido y lanzado aplicaciones móviles y web de nivel productivo en múltiples industrias.', en: 'With a degree in Civil Informatics Engineering from Universidad Técnica Federico Santa María, I have built and shipped production-grade mobile and web applications across multiple industries.' },
        { es: 'Me encanta aprender, adaptarme rápidamente a nuevas tecnologías y colaborar estrechamente con mi equipo para entregar soluciones limpias e impactantes.', en: 'I love learning, adapting quickly to new technologies, and collaborating closely with teammates to deliver clean, impactful solutions.' },
      ],
      highlights: [
        { es: 'Desarrollador Fullstack', en: 'Fullstack Developer' },
        { es: 'Ingeniero Civil Informático', en: 'Software Engineer' },
        { es: 'Apps en Google Play', en: 'Apps on Google Play' },
        { es: 'AWS & Google Cloud', en: 'AWS & Google Cloud' },
        { es: 'Pagos e integraciones', en: 'Payments & Integrations' },
      ],
    },
  },
  {
    id: 'stack',
    spine: {
      titleKey: 'books.stack.spineTitle',
      subtitleKey: 'books.stack.spineSubtitle',
      color: '#1B435B',
      highlightColor: '#2D6A8A',
      thickness: 60,
      roman: 'II',
    },
    content: {
      type: 'stack',
      groups: [
        {
          category: { es: 'Lenguajes', en: 'Languages' },
          color: '#6B2D3E',
          skills: ['TypeScript', 'JavaScript', 'Python', 'Ruby', 'Dart', 'SQL', 'Go / Golang', 'C#', 'Java', 'PHP', 'C/C++'],
        },
        {
          category: { es: 'Frontend', en: 'Frontend' },
          color: '#1B435B',
          skills: ['React', 'Next.js', 'Vue 3', 'Angular', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'Pinia', 'Vuex', 'Framer Motion', 'Electron', 'i18n', 'Vite', 'HTML5', 'CSS3'],
        },
        {
          category: { es: 'Móvil', en: 'Mobile' },
          color: '#1F5C57',
          skills: ['React Native', 'Expo', 'NativeWind', 'Flutter', 'GetX', 'Offline-first', 'Google Maps', 'Google Play'],
        },
        {
          category: { es: 'Backend', en: 'Backend' },
          color: '#2D4A1E',
          skills: ['Node.js', 'NestJS', 'Fastify', 'Express', 'FastAPI', 'Ruby on Rails', 'GraphQL', 'Apollo Server', 'WebSockets', 'Webhooks', 'JWT', 'Zod', 'Sidekiq'],
        },
        {
          category: { es: 'Bases de datos', en: 'Databases' },
          color: '#5C3A1E',
          skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Redis', 'DynamoDB', 'DuckDB', 'Qdrant', 'Hive', 'TypeORM', 'Prisma', 'SQLAlchemy'],
        },
        {
          category: { es: 'IA y automatización', en: 'AI & Automation' },
          color: '#8A4B16',
          skills: ['Claude API', 'Claude Code', 'OpenAI', 'Perplexity', 'Embeddings', 'Vector search', 'Playwright', 'PDF / Excel parsing'],
        },
        {
          category: { es: 'Nube y DevOps', en: 'Cloud & DevOps' },
          color: '#4A2C5E',
          skills: ['AWS', 'Google Cloud (GCP)', 'Amplify Gen 2', 'Cognito', 'AppSync', 'Lambda', 'S3', 'SES', 'Docker', 'GitHub Actions', 'CircleCI', 'Vercel', 'Heroku'],
        },
        {
          category: { es: 'Integraciones y herramientas', en: 'Integrations & Tools' },
          color: '#5E2A2A',
          skills: ['Mercado Pago', 'Flow', 'Transbank', 'Fintoc', 'Brevo', 'SendGrid', 'Google Calendar / Meet API', 'Moodle API', 'Jest', 'Vitest', 'Pytest', 'Git', 'Unity', 'SAP', 'Excel'],
        },
      ],
    },
  },
  {
    id: 'experience',
    spine: {
      titleKey: 'books.experience.spineTitle',
      subtitleKey: 'books.experience.spineSubtitle',
      color: '#2D4A1E',
      highlightColor: '#4A7530',
      thickness: 48,
      roman: 'III',
    },
    content: {
      type: 'experience',
      items: [
        {
          company: 'Blackend',
          role: { es: 'Desarrollador Fullstack', en: 'Fullstack Developer' },
          period: { es: 'Febrero 2025 – Presente', en: 'February 2025 – Present' },
          description: [
            { es: 'Desarrollo y mantención de múltiples aplicaciones productivas para móvil y web.', en: 'Development and maintenance of multiple production applications for mobile and web.' },
            { es: 'Lideré el ciclo completo del producto, desde el diseño de arquitectura hasta el despliegue en iOS, Android y web.', en: 'Led full product lifecycle from architecture design to deployment across iOS, Android and web.' },
            { es: 'Conversación directa con clientes para entender sus necesidades y desarrollar soluciones alineadas a lo que buscan.', en: 'Direct client conversations to understand their needs and build solutions aligned with what they want.' },
            { es: 'Soporte de aplicaciones: atención a usuarios y resolución de problemas en el día a día.', en: 'Application support: assisting users and resolving day-to-day issues.' },
          ],
        },
        {
          company: 'IBM S.A',
          role: { es: 'Consultor IT', en: 'IT Consultant' },
          period: { es: 'Enero – Julio 2023', en: 'January – July 2023' },
          description: [
            { es: 'Migración de versión SAP para el proyecto Carozzi.', en: 'SAP version migration for the Carozzi project.' },
            { es: 'Verificación de consistencia de versiones, carga de perfiles y créditos, actualización de roles y configuración de condiciones de contrato.', en: 'Version consistency verification, profile and credit loading, role updates and contract conditions setup.' },
          ],
        },
        {
          company: 'Práctica Industrial MELÓN S.A',
          role: { es: 'Desarrollador en Práctica', en: 'Intern Developer' },
          period: { es: 'Enero – Marzo 2021', en: 'January – March 2021' },
          description: [
            { es: 'Revisión y diagramación de procesos de negocio.', en: 'Business process review and diagramming.' },
            { es: 'Elaboración de documentos técnicos de entrega.', en: 'Preparation of technical delivery documents.' },
          ],
        },
      ],
    },
  },
  {
    id: 'projects',
    spine: {
      titleKey: 'books.projects.spineTitle',
      subtitleKey: 'books.projects.spineSubtitle',
      color: '#5C3A1E',
      highlightColor: '#8A5A30',
      thickness: 72,
      roman: 'IV',
    },
    content: {
      type: 'projects',
      items: [
        {
          name: 'C13 Hub · Canal 13',
          stack: ['NestJS', 'TypeScript', 'TypeORM', 'PostgreSQL', 'React', 'shadcn/ui'],
          description: { es: 'Hub de ventas y facturación de las suscripciones digitales de Canal 13: recibe los pagos de Flow y Mercado Pago, entrega boletas y notas de crédito a la facturación del canal, envía la boleta al cliente por correo y ofrece un panel con roles para seguir ventas y pedir reembolsos.', en: 'Sales and invoicing hub for Canal 13’s digital subscriptions: ingests Flow and Mercado Pago payments, hands receipts and credit notes to the channel’s invoicing system, emails the receipt to the customer and provides a role-based panel to track sales and request refunds.' },
          challenge: { es: 'Que ningún pago se pierda ni se registre dos veces, aunque las pasarelas avisen tarde, repitan avisos o el hub esté caído, y que cada venta llegue a facturarse una sola vez con su folio.', en: 'Making sure no payment is lost or recorded twice, even when gateways notify late, repeat notifications or the hub is down, and that each sale is invoiced exactly once with its folio.' },
          solution: { es: 'Webhook de Flow con cola y reintentos con espera creciente, consulta periódica a Mercado Pago con ventana de recuperación, API con acuse idempotente para el job de facturación, notas de crédito por reembolsos y contracargos, cola de correos con Brevo y tests e2e contra Postgres.', en: 'Flow webhook with a queue and exponential-backoff retries, periodic Mercado Pago polling with a catch-up window, an API with idempotent acknowledgements for the invoicing job, credit notes for refunds and chargebacks, a Brevo email queue and e2e tests against Postgres.' },
        },
        {
          name: 'LicitaWin',
          stack: ['Vue 3', 'TypeScript', 'Fastify', 'Pinia', 'Tailwind', 'OpenAI', 'Perplexity'],
          description: { es: 'SaaS para proveedores del Estado chileno que cotizan Compras Ágiles en Mercado Público: búsqueda de oportunidades, cotizador con precios de retail asistido por IA, gestión de equipo y envío a mercadopublico.cl.', en: 'SaaS for Chilean public-procurement suppliers quoting Agile Purchases on Mercado Público: opportunity search, AI-assisted retail price quoting, team management and submission to mercadopublico.cl.' },
          challenge: { es: 'Orquestar búsqueda de precios en retail chileno, sincronización con Mercado Público y flujos multi-rol (vendedores, admins) con alto volumen de oportunidades.', en: 'Orchestrating Chilean retail price search, Mercado Público sync and multi-role flows (sellers, admins) under high opportunity volume.' },
          solution: { es: 'SPA Vue 3 + API Fastify con proxy de IA, WebSockets para gestión en tiempo real, panel de oportunidades y extensión de Chrome para el envío autenticado a Mercado Público.', en: 'Vue 3 SPA + Fastify API with AI proxy, WebSockets for real-time management, opportunity panel and a Chrome extension for authenticated Mercado Público submission.' },
          demo: 'https://licitawin.blackend.dev',
        },
        {
          name: 'Alisur Formulator',
          stack: ['Ruby on Rails', 'Vue.js', 'PostgreSQL', 'Sidekiq', 'ActiveAdmin'],
          description: { es: 'Plataforma multi-tenant de formulación nutricional de raciones para ganado lechero (modelo CNCPS), con pedidos, pagos, inventario y calendario de producción para Alisur, Colún y Coagra.', en: 'Multi-tenant nutritional ration formulation platform for dairy cattle (CNCPS model), with orders, payments, inventory and production calendar for Alisur, Colún and Coagra.' },
          challenge: { es: 'Calcular fórmulas nutricionales válidas bajo restricciones por tenant, ingredientes y límites de granos, integrando comercio (pedidos/pagos) en la misma app.', en: 'Computing valid nutritional formulas under per-tenant, ingredient and grain-limit constraints, while integrating commerce (orders/payments) in the same app.' },
          solution: { es: 'Formulador interactivo Vue sobre Rails 6.1, ejecución CNCPS asíncrona, contexto multi-empresa y flujos de pedido/pago (PuntoPagos/Transbank) con ActiveAdmin.', en: 'Interactive Vue formulator on Rails 6.1, async CNCPS execution, multi-company context and order/payment flows (PuntoPagos/Transbank) with ActiveAdmin.' },
          demo: 'https://www.alisur.cl',
        },
        {
          name: 'Checkview',
          stack: ['Flutter', 'Amplify Gen 2', 'AWS', 'Hive', 'GetX'],
          description: { es: 'App móvil de inspección de calidad agrícola (intake, visit, finish, destination) para inspectores y empresas: reportes con defectos/mediciones, gestión de especies, clientes, exportadores y growers, más envío de reportes por correo.', en: 'Mobile agricultural quality-inspection app (intake, visit, finish, destination) for inspectors and companies: defect/measurement reports, species/client/exporter/grower management, and report email delivery.' },
          challenge: { es: 'Operar en packing y terreno con conectividad intermitente, sin perder reportes, fotos ni catálogos, y sincronizar sin conflictos al volver online.', en: 'Operating in packing houses and the field with intermittent connectivity without losing reports, photos or catalogs, then syncing without conflicts when back online.' },
          solution: { es: 'Flutter offline-first con Hive + Amplify Gen 2 (Cognito, AppSync, S3, Lambda): repositorios GetX, sync diferido y reportes HTML/PDF enviados vía backend.', en: 'Offline-first Flutter with Hive + Amplify Gen 2 (Cognito, AppSync, S3, Lambda): GetX repositories, deferred sync and HTML/PDF reports sent through the backend.' },
          demo: 'https://play.google.com/store/apps/details?id=pro.checkview.checkview_go&hl=es_419',
        },
        {
          name: 'Academia R',
          stack: ['React Native', 'Moodle API', 'TypeScript'],
          description: { es: 'App de e-learning para colaboradores de Ripley: catálogo de cursos Moodle, progreso, contenidos y evaluaciones desde el móvil, sin depender del campus web.', en: 'E-learning app for Ripley employees: Moodle course catalog, progress, content and assessments on mobile, without relying on the web campus.' },
          challenge: { es: 'La API REST de Moodle es inconsistente (auth por token, payloads heterogéneos) y debía sentirse nativa en iOS/Android con sesión estable.', en: 'Moodle’s REST API is inconsistent (token auth, heterogeneous payloads) and still needed to feel native on iOS/Android with a stable session.' },
          solution: { es: 'Capa de abstracción tipada que normaliza endpoints Moodle a un estado de app limpio, con refresh de token y pantallas orientadas a progreso del curso.', en: 'Typed abstraction layer normalizing Moodle endpoints into clean app state, with token refresh and course-progress-oriented screens.' },
          demo: 'https://play.google.com/store/apps/details?id=com.alfredollanos.academiar&hl=es_419',
        },
        {
          name: 'Hereneo',
          stack: ['Vue.js', 'JavaScript', 'Vuex', 'Fastify', 'PostgreSQL'],
          description: { es: 'Marketplace de productos infantiles que conecta padres con vendedores verificados: catálogo, búsqueda, fichas de producto y flujo de compra enfocado en confianza y usabilidad.', en: 'Infant-products marketplace connecting parents with verified sellers: catalog, search, product detail and checkout focused on trust and usability.' },
          challenge: { es: 'Catálogo amplio con filtros cruzados (edad, categoría, precio, vendedor) sin degradar la experiencia en dispositivos modestos.', en: 'A wide catalog with cross filters (age, category, price, seller) without degrading UX on modest devices.' },
          solution: { es: 'Frontend Vue con filtros computados, debounce y lazy loading; API Fastify + PostgreSQL para catálogo, vendedores y carrito/sesión sin recargas innecesarias.', en: 'Vue frontend with computed filters, debounce and lazy loading; Fastify API + PostgreSQL for catalog, sellers and cart/session without unnecessary reloads.' },
          demo: 'https://www.hereneo.cl',
        },
        {
          name: 'Caliper',
          stack: ['React Native', 'SQLite'],
          description: { es: 'App de campo para inventario forestal: captura de mediciones y estructuras de árboles, organización por parcelas/equipos y compartición de datos entre brigadas en terreno.', en: 'Field app for forest inventory: capture measurements and tree structures, organize by plots/teams and share data across ground crews.' },
          challenge: { es: 'Modelar jerarquías forestales complejas y seguir trabajando sin señal, con sync confiable al reconectar varios dispositivos.', en: 'Modeling complex forest hierarchies and keep working offline, with reliable sync when several devices reconnect.' },
          solution: { es: 'Esquema local SQLite con cola de cambios pendientes y sincronización al recuperar red, más UI móvil pensada para uso con guantes y poca batería.', en: 'Local SQLite schema with a pending-change queue and sync-on-reconnect, plus a mobile UI suited for gloves and low battery.' },
          demo: 'https://play.google.com/store/apps/details?id=com.alfredollanos.Caliper&hl=es_419',
        },
        {
          name: 'Chiquitina',
          stack: ['Ruby on Rails', 'PostgreSQL', 'ActionMailbox'],
          description: { es: 'Plataforma que convierte solicitudes llegadas por correo en tickets/workflows trazables: parseo, enrutamiento, estados y seguimiento para reducir el procesamiento manual.', en: 'Platform that turns inbound email requests into traceable tickets/workflows: parsing, routing, statuses and tracking to cut manual processing.' },
          challenge: { es: 'Correos con formatos irregulares, adjuntos y múltiples remitentes debían entrar a flujos estructurados sin perder contexto ni historial.', en: 'Irregular email formats, attachments and multiple senders had to enter structured flows without losing context or history.' },
          solution: { es: 'Pipeline ActionMailbox con reglas de enrutamiento, estados versionados en PostgreSQL y panel operativo para revisar/avanzar cada solicitud.', en: 'ActionMailbox pipeline with routing rules, versioned statuses in PostgreSQL and an ops panel to review/advance each request.' },
        },
        {
          name: 'EduMatch',
          stack: ['Vue 3', 'TypeScript', 'Tailwind', 'FastAPI', 'PostgreSQL', 'Fintoc', 'Google Meet'],
          description: { es: 'Plataforma que conecta estudiantes con el profesor ideal para aprender: búsqueda guiada, reserva de clases por Google Meet, pagos y paneles para estudiantes, apoderados, profesores y administración.', en: 'Platform that matches students with the right tutor: guided search, class booking over Google Meet, payments, and dashboards for students, guardians, teachers and admins.' },
          challenge: { es: 'Coordinar cuatro roles con reglas distintas (menores de edad que necesitan a su apoderado, agenda y disponibilidad de profesores, pagos y retiros mensuales) manteniendo la cuenta segura.', en: 'Coordinating four roles with different rules (minors who need a guardian, teacher availability and scheduling, payments and monthly payouts) while keeping accounts secure.' },
          solution: { es: 'SPA Vue 3 + API FastAPI/PostgreSQL con login por RUT y JWT en cookie HttpOnly, Google Calendar/Meet para las clases, Fintoc para pagos y retiros a profesores, correos transaccionales, resumen semanal a apoderados y CI con despliegue automático.', en: 'Vue 3 SPA + FastAPI/PostgreSQL API with RUT login and JWT in an HttpOnly cookie, Google Calendar/Meet for classes, Fintoc for payments and teacher payouts, transactional emails, weekly guardian summaries and CI with automatic deploys.' },
          demo: 'https://edumatchchile.cl',
        },
        {
          name: 'PROTEF',
          stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Zod', 'Nodemailer', 'Vercel'],
          description: { es: 'Sitio web de PROTEF, empresa de seguridad electrónica en Concepción desde 1995: servicios para edificios y condominios (CCTV, cercos eléctricos SEC, portones, citófonos, control de acceso y alarmas), planes de mantención y contacto para urgencias.', en: 'Website for PROTEF, an electronic security company in Concepción since 1995: services for buildings and condos (CCTV, SEC electric fences, gates, intercoms, access control and fire alarms), maintenance plans and urgent contact.' },
          challenge: { es: 'Reemplazar un sitio antiguo y lograr que cada servicio aparezca en búsquedas locales, guiando a quien tiene una falla a llamar primero y dejando el formulario para cotizaciones.', en: 'Replacing an old site and getting each service found in local search, steering people with a failure to call first and leaving the form for quotes.' },
          solution: { es: 'Next.js estático con una landing SEO por servicio, JSON-LD y sitemap, botones flotantes de llamada y WhatsApp, y formulario con validación Zod, honeypot, rate limit y envío por correo.', en: 'Static Next.js with one SEO landing per service, JSON-LD and sitemap, floating call and WhatsApp buttons, and a form with Zod validation, honeypot, rate limiting and email delivery.' },
          demo: 'https://www.protef.cl',
        },
      ],
    },
  },
  {
    id: 'experimental',
    spine: {
      titleKey: 'books.experimental.spineTitle',
      subtitleKey: 'books.experimental.spineSubtitle',
      color: '#4A2C5E',
      highlightColor: '#7A4A8E',
      thickness: 44,
      roman: 'V',
    },
    content: {
      type: 'experimental',
      items: [
        {
          name: 'D&D Compendium',
          stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Zod', 'next-intl'],
          description: { es: 'Compendio privado y mesa online para D&D (reglas 2024), en español e inglés: monstruos ilustrados, conjuros, clases, equipo, guías de personajes y hojas editables. El DM abre una mesa con su mapa, invita por enlace y todos juegan en vivo con fichas, dados animados, áreas dibujadas y combate por turnos.', en: 'Private compendium and online tabletop for D&D (2024 rules), in Spanish and English: illustrated monsters, spells, classes, gear, character build guides and editable sheets. The DM opens a table with their map, invites players by link and everyone plays live with tokens, animated dice, drawn areas and turn-based combat.' },
          challenge: { es: 'Convertir PDFs irregulares (texto y OCR) en datos bilingües fiables, y sincronizar la mesa en vivo sin que los jugadores reciban lo que el DM oculta: enemigos, su vida, tiradas secretas o zonas del mapa.', en: 'Turning messy PDFs (text and OCR) into reliable bilingual data, and syncing the table live without players ever receiving what the DM hides: enemies, their hit points, secret rolls or map areas.' },
          solution: { es: 'Pipeline de extracción validado con Zod y mesa sobre Supabase Realtime, con consulta periódica de respaldo. El servidor decide los dados, filtra los datos según quién mira y pinta de negro las zonas ocultas en la imagen que reciben los jugadores.', en: 'Zod-validated extraction pipeline and a table built on Supabase Realtime, with polling as a fallback. The server decides dice results, filters data per viewer and blacks out hidden areas in the image players receive.' },
          demo: 'https://dnd-compendium-psi.vercel.app/',
        },
        {
          name: 'Combate D&D',
          stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'GitHub Actions'],
          description: { es: 'App para llevar el combate en una mesa presencial de D&D: el DM crea una sala, los jugadores entran con un código o QR, sin registrarse, y todos siguen en su pantalla la iniciativa, los turnos y la vida.', en: 'App for running combat at an in-person D&D table: the DM creates a room, players join with a code or QR, no sign-up needed, and everyone follows initiative, turns and hit points on their own screen.' },
          challenge: { es: 'Que todos vean el mismo combate en vivo, pero cada uno solo lo que le corresponde: los enemigos ocultos y la vida exacta de los enemigos son secretos del DM.', en: 'Keeping everyone on the same live combat while each person sees only what they should: hidden enemies and exact enemy hit points are the DM’s secret.' },
          solution: { es: 'Reglas en PostgreSQL: lectura filtrada con RLS y escritura solo mediante funciones que validan permisos. Realtime avisa de los cambios, y la CI ejecuta pruebas pgTAP y de punta a punta antes de aplicar las migraciones.', en: 'Rules live in PostgreSQL: reads filtered with RLS and writes only through functions that check permissions. Realtime announces changes, and CI runs pgTAP and end-to-end tests before applying migrations.' },
          demo: 'https://dnd-combate.vercel.app',
        },
        {
          name: 'Miniaturas',
          stack: ['Electron', 'Vue 3', 'TypeScript', 'Three.js', 'Python', 'Blender', 'ComfyUI', 'Claude Code'],
          description: { es: 'App de escritorio para Windows que convierte imágenes de personajes de D&D en modelos 3D y en STL listos para imprimir, con cola de trabajos, visor 3D, historial y cambios pedidos por texto, como «base de piedra».', en: 'Windows desktop app that turns images of D&D characters into 3D models and print-ready STL files, with a job queue, 3D viewer, history and changes requested in plain text, such as “stone base”.' },
          challenge: { es: 'Los modelos generados por IA traen huecos, piezas sueltas y partes demasiado finas para imprimir, y los cambios por texto implican ejecutar en el equipo código escrito por una IA.', en: 'AI-generated models come with holes, loose pieces and parts too thin to print, and text-based changes mean running AI-written code on the user’s machine.' },
          solution: { es: 'Generación local con ComfyUI (Pixal3D y TRELLIS.2) y un proceso en Blender que cierra huecos, engrosa lo fino, añade la base y valida el STL. Claude propone cada cambio como script, que se muestra completo, con lo sospechoso destacado, y solo se ejecuta si el usuario lo aprueba.', en: 'Local generation with ComfyUI (Pixal3D and TRELLIS.2) and a Blender step that closes holes, thickens thin parts, adds the base and validates the STL. Claude proposes each change as a script, shown in full with suspicious lines highlighted, and it only runs if the user approves it.' },
          github: 'https://github.com/darkyuyo/miniaturas',
        },
        {
          name: 'Arsis — VR',
          stack: ['Unity', 'C#', 'XR Toolkit'],
          description: { es: 'Experiencia VR para la Feria de Software: escenarios inmersivos donde el usuario practica habilidades sociales y profesionales (entrevista, networking, presentación) en un entorno controlado.', en: 'VR experience for the Software Fair: immersive scenarios where users practice social and professional skills (interview, networking, presentation) in a controlled environment.' },
          challenge: { es: 'Interacciones mano/controlador fluidas y presencia creíble sin caer bajo 72/90 FPS en hardware de feria.', en: 'Fluid hand/controller interactions and believable presence without dropping under 72/90 FPS on fair hardware.' },
          solution: { es: 'Grafo de escena y LODs optimizados, variantes de shaders livianas e interacciones sobre XR Toolkit con feedback háptico/visual acotado.', en: 'Optimized scene graph and LODs, lightweight shader variants and XR Toolkit interactions with restrained haptic/visual feedback.' },
        },
        {
          name: 'Videojuego — Memoria USM',
          stack: ['Unity', 'C#'],
          description: { es: 'Prototipo jugable de titulación alineado a criterios de fondo cultural: mecánicas, narrativa y producción mínima para demostrar el concepto en jurado y demo pública.', en: 'Playable graduation prototype aligned with cultural-fund criteria: mechanics, narrative and minimal production to prove the concept in jury and public demo.' },
          challenge: { es: 'Alcance académico vs. calidad de demo: evitar feature creep y aún así entregar un loop completo y legible.', en: 'Academic scope vs. demo quality: avoid feature creep while still shipping a complete, readable game loop.' },
          solution: { es: 'Vertical slice ágil (un nivel/loop núcleo primero), priorización de feel y claridad de controles antes de contenido secundario.', en: 'Agile vertical slice (one core level/loop first), prioritizing feel and control clarity before secondary content.' },
          demo: 'https://darkyuyo.itch.io/lil-dancers',
        },
      ],
    },
  },
  {
    id: 'education',
    spine: {
      titleKey: 'books.education.spineTitle',
      subtitleKey: 'books.education.spineSubtitle',
      color: '#1E3A4A',
      highlightColor: '#2D5A6A',
      thickness: 44,
      roman: 'VI',
    },
    content: {
      type: 'education',
      items: [
        {
          institution: 'Universidad Técnica Federico Santa María',
          degree: { es: 'Ingeniería Civil en Informática', en: 'Computer Engineering' },
          period: { es: 'Marzo 2018 – Septiembre 2024', en: 'March 2018 – September 2024' },
        },
      ],
    },
  },
  {
    id: 'courses',
    spine: {
      titleKey: 'books.courses.spineTitle',
      subtitleKey: 'books.courses.spineSubtitle',
      color: '#3D3D1E',
      highlightColor: '#6A6A35',
      thickness: 38,
      roman: 'VII',
    },
    content: {
      type: 'courses',
      items: [
        { name: { es: 'Conceptos básicos de React', en: 'Introduction to React' }, provider: 'Meta', year: '2023' },
        { name: { es: 'React Avanzado', en: 'Advanced React' }, provider: 'Meta', year: '2023' },
      ],
    },
  },
  {
    id: 'contact',
    spine: {
      titleKey: 'books.contact.spineTitle',
      subtitleKey: 'books.contact.spineSubtitle',
      color: '#5E2A2A',
      highlightColor: '#8E4A4A',
      thickness: 46,
      roman: 'VIII',
    },
    content: {
      type: 'contact',
      items: [
        { icon: '✉', label: { es: 'Correo', en: 'Email' }, value: 'alfredo.llanos@sansano.usm.cl', href: 'mailto:alfredo.llanos@sansano.usm.cl' },
        { icon: '📱', label: { es: 'Teléfono', en: 'Phone' }, value: '+56 9 7950 8792', href: 'tel:+56979508792' },
        { icon: '📍', label: { es: 'Ubicación', en: 'Location' }, value: 'Talagante, Chile' },
        { icon: '🔗', label: { es: 'LinkedIn', en: 'LinkedIn' }, value: 'linkedin.com/in/alfredo-llanos', href: 'https://www.linkedin.com/in/alfredo-llanos' },
        { icon: '⌨', label: { es: 'GitHub', en: 'GitHub' }, value: 'github.com/darkyuyo', href: 'https://github.com/darkyuyo' },
        { icon: '⬇', label: { es: 'Curriculum', en: 'Resume' }, value: 'Alfredo-Llanos-CV.pdf', href: '/Alfredo-Llanos-CV.pdf' },
      ],
    },
  },
]
