import type { ExtraProjectDetails } from '@typings/projectDetails';

export const extraProjectDetails: ExtraProjectDetails = {
  "controlCubiertas": {
    // Descripción corta y demo vienen de GitHub (description y homepage del repo).
    name: "TireOps",
    image: "/images/tireops.png",
    longDescription: `
Software de gestión de cubiertas para talleres y empresas de transporte, que desarrollo como **freelance para TMBC** desde mayo de 2025. Está **en producción** y sigo sumando fixes y features. Soy el único desarrollador del producto completo: backend, app de escritorio Electron y dos apps web en React.

Nació como **controlCubiertas**, una app de escritorio para un solo cliente, y evolucionó a un SaaS en este mismo repositorio.

### Qué construí
- **SaaS multi-tenant** con una base de datos de MongoDB por empresa: un plano de control (tenants y usuarios) y un plano de datos donde cada request resuelve la conexión de su tenant desde el JWT firmado, revalidado contra el plano de control en cada llamada.
- Autenticación con access tokens de corta duración y refresh tokens, y permisos por rol (**RBAC**).
- Backend en **Node.js y Express** con Mongoose, validación con Zod y documentación con Swagger, desplegado como función serverless en Vercel sobre **MongoDB Atlas**.
- App **Electron** con actualizaciones automáticas desde GitHub Releases, comprobantes impresos por movimiento con numeración correlativa reservada en el backend, reportes de flota y desgaste, y monitoreo de errores con Sentry.
- Historial auditable: cada movimiento se puede corregir o deshacer, y la corrección queda registrada junto al original en lugar de pisarlo.
  `,
    technologies: [
      "React.js",
      "TypeScript",
      "Electron.js",
      "Node.js",
      "MongoDB",
      "Tailwind CSS"
    ],
  },
  "LunaticAssist": {
    // Repo público (Lunatico0/LunaticAssist), por eso la tarjeta lleva link al código.
    // description "" evita que la tarjeta sume la descripción de GitHub a la de acá.
    // Capturas con datos de ejemplo (proyecto "Acme"), sin mails ni nombres de clientes.
    // Las capturas con datos reales de trabajo quedaron afuera a propósito.
    name: "Lunatic",
    image: "/images/lunatic.webp",
    gallery: [
      { src: "/images/lunatic/hoy.webp", alt: "Lunatic: pantalla Hoy con el chat del asistente, las sesiones, la agenda y el plan del día" },
      { src: "/images/lunatic/chat.webp", alt: "Lunatic: el asistente resume el arreglo de una sesión y muestra las respuestas que llegaron de otras sesiones" },
      { src: "/images/lunatic/sesiones.webp", alt: "Lunatic: sesiones de Claude Code, una esperando una decisión" },
      { src: "/images/lunatic/cambios.webp", alt: "Lunatic: commits y archivos tocados del día en una sesión" },
      { src: "/images/lunatic/calendario.webp", alt: "Lunatic: calendario semanal con las reuniones" },
      { src: "/images/lunatic/vista.webp", alt: "Lunatic: visor de los archivos que generan las sesiones" },
      { src: "/images/lunatic/modelos.webp", alt: "Lunatic: ajuste del modelo de IA por tipo de trabajo" },
      { src: "/images/lunatic/uso.webp", alt: "Lunatic: uso y límites de la semana" },
    ],
    description: "",
    shortDescription: "Mi asistente personal con IA: maneja varias sesiones de Claude Code a la vez, la IA le pide acciones tipadas que la app valida y aplica con deshacer, y se conecta con Outlook y Teams por MCP. Node sin dependencias.",
    longDescription: `
Asistente personal que diseñé y construí para organizar mi día de desarrollador, y que uso todos los días. Corre **solo en mi máquina** (servidor Node en 127.0.0.1 con interfaz web) y está hecho con **Node.js y JavaScript vanilla, sin dependencias de npm**. Lo más interesante es cómo integra la IA: no es un chat suelto, es una app que **orquesta agentes** y controla lo que la IA puede tocar.

### Integración con IA
- **Varias sesiones de Claude Code a la vez.** Abre sesiones interactivas en la carpeta de cada proyecto, les manda pedidos y recibe sus respuestas **por HTTP** en un buzón durable. Detecta cuáles están vivas (pid y hora de inicio del proceso), calcula su estado (trabajando, respondió, te necesita, inactiva) y avisa cuando una quedó **trabada** esperando un permiso.
- **Acciones tipadas con deshacer.** La IA no edita ningún archivo: termina su respuesta con bloques de acción (17 tipos: plan del día, inbox, calendario personal, notas, seguimientos, abrir una sesión). El servidor **valida** cada una, la aplica de a una por vez y devuelve su acción inversa, así toda acción se puede deshacer desde la interfaz.
- **Outlook y Teams por MCP, en solo lectura.** Los syncs lanzan Claude Code en modo restringido con los conectores MCP de Microsoft 365 y una **salida con esquema JSON fijo**. El servidor valida el resultado y recién ahí reemplaza el archivo anterior; si algo no valida, se conserva el viejo.
- **Chat con resúmenes.** Cada respuesta empieza con una línea de resumen que escribe el mismo turno (sin una segunda llamada al modelo). El widget de escritorio muestra solo esa línea, para entender de un vistazo en medio de una reunión.
- **Avisos y seguimientos.** "Avisame si no contesta en dos horas" crea un seguimiento que se cierra solo cuando llega el mensaje y, si vence, aparece como tarjeta. Todo se resuelve con el reloj local y **cero tokens**.
- **Proveedores con respaldo.** Claude Code o cualquier servicio compatible con OpenAI (Ollama, LM Studio, OpenRouter). Si uno se queda sin cuota o sin crédito, o la red se cae, el chat pasa al siguiente.

### Resiliencia
- Escrituras atómicas de los archivos de datos y validación de cada uno antes de reemplazarlo.
- Proceso de chat que **se reinicia solo con espera creciente**, retoma la misma conversación y ofrece "Reparar y reintentar" si una quedó trabada.
- Clasificación de los fallos de cada proveedor (cuota, límite con espera, facturación, autenticación, red caída) para decidir si se salta, se marca agotado o se corta.
- Los pedidos a sesiones sobreviven a un corte: el buzón HTTP las guarda aunque el proceso que preguntó ya haya terminado.

### Lo técnico
- Servidor HTTP propio con **eventos en vivo (SSE)** hacia la interfaz, solo en 127.0.0.1 y con chequeo de origen en cada pedido que no es GET.
- Detección de novedades de Teams y Outlook sin pollear ninguna nube: lectura en solo lectura de la base de notificaciones de Windows con **node:sqlite** y **UI Automation**.
- Widget de escritorio en WPF por PowerShell y lógica pura y testeable en casi todos los módulos, con más de **1.300 tests** en el runner nativo de Node.
- Seguridad explícita: el chat con Claude Code corre con permisos amplios, por eso el código bloquea por defecto confirmar commits y hacer push, con una lista propia para sumar más límites.
  `,
    technologies: [
      "Node.js",
      "JavaScript",
      "Claude Code",
      "MCP",
      "SSE",
      "SQLite",
      "PowerShell"
    ],
  },
  "Canela-Cakes-menu": {
    image: "/images/Canela.png",
    shortDescription: "Menú digital SPA con navegación fluida, microinteracciones y experiencia optimizada para cafeterías.",
    longDescription: `
Single Page Application accesible vía QR, diseñada para ofrecer una navegación suave y clara en dispositivos móviles.

### Qué construí
- UI en **Astro + TS** con foco en performance.
- Sistema de navegación sincronizado con scroll usando Intersection Observer.
- Microinteracciones y secciones dinámicas para mejorar la experiencia.
- Diseño simple, ligero y fácil de mantener.

### Qué demuestra este proyecto
- Dominio de UX para interfaces móviles.
- Implementación de microinteracciones intuitivas.
- Capacidad para crear SPAs rápidas y centradas en el usuario.
  `,
    technologies: [
      "Astro",
      "TypeScript",
      "Tailwind CSS",
      "UI/UX"
    ],
  },
  "QRStyle": {
    image: "/images/QRStyle.png",
    shortDescription: "Generador visual de QR con personalización avanzada: colores, formas, gradientes, logos y exportación SVG.",
    longDescription: `
Herramienta visual para crear códigos QR estilizados, con previsualización en tiempo real y control granular del diseño.

### Qué construí
- UI en **React** con múltiples capas de estado y controles visuales.
- Lógica personalizada para renderizado y exportación de **SVG**.
- Personalización completa: colores, gradientes, bordes, logos, patrones.
- Diseño UX simple pero flexible, pensado para usuarios no técnicos.

### Qué demuestra este proyecto
- Habilidad para construir interfaces **interactivas y visuales**.
- Dominio de lógica de render dinámico y manipulación de SVG.
- Pensamiento orientado a producto y experiencia de usuario.
  `,
    technologies: [
      "React.js",
      "TypeScript",
      "SVG Rendering",
      "Tailwind CSS",
      "Design Systems"
    ],
  },
  "Artemisa": {
    image: "/images/artemisa-dashboard.png",
    shortDescription: "E-commerce MERN completo con pagos por MercadoPago y un ERP simple para gestionar productos y stock.",
    longDescription: `
Mi primer proyecto grande: una plataforma full-stack con tienda pública y panel de administración para manejar productos, stock, ventas y presupuestos, con un catálogo de unos 350 productos.

### Qué construí
- Frontend en **React + TS** con componentes escalables y formularios complejos.
- API REST en **Node.js y Express** con **MongoDB**, autenticación **JWT** y manejo de imágenes.
- Integración de pagos con **MercadoPago**.
- ERP simple: gestión de productos y stock, presupuestos y dashboards en el panel administrativo.

### Qué demuestra este proyecto
- Experiencia real construyendo **productos completos** (UI + lógica + pagos).
- Integración frontend/backend sólida sobre el stack **MERN**.
- Manejo de inventario, estados complejos y flujos administrativos.
  `,
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "MercadoPago"
    ],
  },
  "DobleL": {
    image: "/images/dobleL-Hero.png",
    shortDescription: "Landing page moderna para estudio de arquitectura, diseñada con enfoque en branding, performance y estructura visual clara.",
    longDescription: `
Página institucional creada para un estudio de arquitectura, enfocada en transmitir identidad profesional mediante una estructura visual limpia y animaciones sutiles.

### Qué construí
- Landing page responsiva con secciones dinámicas y diseño modular.
- Layout con jerarquía visual clara y uso de componentes reutilizables.
- Animaciones ligeras y microtransiciones para mejorar la experiencia.
- Optimización de tiempos de carga y performance general de la página.

### Qué demuestra este proyecto
- Capacidad para crear interfaces **claras, modernas y orientadas a marca**.
- Dominio de diseño UI/UX aplicado a proyectos comerciales reales.
- Buen manejo de layouts, tipografía y composición visual.
  `,
    technologies: [
      "Astro",
      "TypeScript",
      "Tailwind CSS",
      "UI/UX",
      "Responsive Design"
    ],
  },
  "CodeByPittana": {
    image: "/images/CodeByPittana.png",
    shortDescription: "Repositorio del portfolio personal, diseñado para presentar experiencia, proyectos y narrativa profesional como Full Stack Engineer.",
    longDescription: `
Portfolio desarrollado para comunicar habilidades técnicas, experiencia y proyectos destacados, con un diseño moderno centrado en claridad y estructura.

### Qué construí
- Arquitectura completa de portfolio con secciones dinámicas y contenido cargado desde archivos de datos.
- Integración con la API de GitHub para mostrar proyectos en tiempo real.
- Sistema de componentes reutilizables y tematizado consistente.
- Animaciones suaves y diseño visual cohesivo, orientado a destacar contenido.

### Qué demuestra este proyecto
- Dominio de **arquitectura frontend** para sitios altamente estructurados.
- Capacidad para integrar datos externos (GitHub API).
- Pensamiento orientado a presentación técnica y experiencia profesional.
  `,
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "GitHub API"
    ],
  },
  "Artemisa-Landing": {
    image: "/images/artemisa.png",
    shortDescription: "Landing page promocional creada para acompañar el lanzamiento del e-commerce Artemisa, con enfoque en claridad visual y conversión.",
    longDescription: `
Página promocional diseñada para presentar los productos y el valor del e-commerce Artemisa, con un enfoque en comunicación visual clara y carga rápida.

### Qué construí
- Landing page responsiva con una estructura pensada para conversión.
- Secciones informativas con imágenes y contenido dinámico.
- Diseño visual alineado con el branding del proyecto principal.
- Optimizaciones básicas de performance y accesibilidad.

### Qué demuestra este proyecto
- Capacidad para crear **interfaces limpias, rápidas y orientadas a producto**.
- Buen manejo de layouts y comunicación visual.
- Experiencia construyendo páginas comerciales dentro de un ecosistema mayor.
  `,
    technologies: [
      "React.js",
      "JavaScript",
      "CSS",
      "HTML",
      "Responsive Design"
    ],
  },
  "discordBot-Musicologo": {
    image: "/images/discordBot.png",
    shortDescription: "Bot modular para Discord con comandos dinámicos, manejo de eventos en tiempo real y consumo de APIs externas.",
    longDescription: `
Bot diseñado para comunidades de Discord con funciones de música, utilidades y administración, construido con arquitectura modular y manejo asincrónico de eventos.

### Qué construí
- Sistema de **comandos dinámicos** cargados automáticamente desde módulos.
- Integración con APIs externas para reproducción de música y utilidades.
- Manejo de eventos en tiempo real usando Discord.js (interacciones, botones, colas).
- Arquitectura modular y extensible pensada para nuevas funcionalidades.

### Qué demuestra este proyecto
- Dominio de **lógica asincrónica** y manejo de eventos en tiempo real.
- Experiencia integrando APIs y construyendo herramientas backend.
- Capacidad para estructurar proyectos Node.js de forma clara y escalable.
  `,
    technologies: [
      "Node.js",
      "Discord.js",
      "JavaScript",
      "Asynchronous Logic",
      "API Integration"
    ],
  },
};
