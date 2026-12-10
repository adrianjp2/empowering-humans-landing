/**
 * Configuración centralizada de la web comercial Empowering Humans.
 *
 * Datos actualizados con la respuesta oficial del cliente.
 * Los datos societarios/registrales y el dominio definitivo permanecen
 * expresamente pendientes hasta la constitución formal de la sociedad.
 */

export const SITE_CONFIG = {
  brandName: "Empowering Humans",
  // Pendiente de confirmación del dominio definitivo
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://empowering-humans-front-production.up.railway.app",
  // Pendiente de confirmación de URL definitiva de la plataforma
  appLoginUrl:
    process.env.NEXT_PUBLIC_APP_LOGIN_URL || "https://empowering-humans-front-production.up.railway.app/login",
  // Endpoint opcional del backend Laravel para guardar solicitudes en la bandeja Superadmin
  backendApiUrl: process.env.NEXT_PUBLIC_API_URL || "",

  // Datos de contacto oficiales
  contact: {
    email: "empoweringhumans2026@gmail.com",
    phoneDisplay: "+34 656 651 058",
    phoneHref: "tel:+34656651058",
    whatsappNumber: "34656651058",
    whatsappDisplay: "+34 656 651 058",
    whatsappMessage:
      "Hola, me gustaría solicitar información y una demo de Empowering Humans.",
    schedule: "Lunes a viernes, 9:00 – 18:30 (CET)",
  },

  // Datos societarios pendientes hasta constitución formal de la sociedad
  legal: {
    companyLegalName: "Empowering Humans (sociedad en proceso de constitución — datos pendientes)",
    cif: "Pendiente de asignación tras la constitución de la sociedad",
    address: "Pendiente de publicación tras la constitución de la sociedad",
    registry: "Pendiente de inscripción en el Registro Mercantil",
    contactEmail: "empoweringhumans2026@gmail.com",
  },

  // Planes comerciales (todos bajo modalidad "Pide presupuesto")
  pricingPlans: [
    {
      id: "starter",
      name: "Starter",
      badge: "Equipos en crecimiento",
      priceLabel: "Pide presupuesto",
      priceSuffix: "propuesta a medida",
      employeeLimit: "Hasta 50 empleados",
      description:
        "Pensado para pymes que quieren digitalizar su registro de jornada, expedientes y documentación laboral con una propuesta adaptada a su equipo.",
      highlighted: false,
      ctaLabel: "Pide presupuesto",
      features: [
        "Control horario legal inmutable (web y móvil)",
        "Centros de trabajo, turnos y cuadrantes",
        "Ficha digital, directorio y portal del empleado",
        "Gestión documental y firma electrónica",
        "Auditoría legal (4 años) y exportación a Excel",
        "Soporte por email en horario laboral",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      badge: "Más popular",
      priceLabel: "Pide presupuesto",
      priceSuffix: "propuesta a medida",
      employeeLimit: "Hasta 250 empleados",
      description:
        "Para empresas en expansión con varias sedes que buscan puesta en marcha guiada y acompañamiento cercano.",
      highlighted: true,
      ctaLabel: "Pide presupuesto",
      features: [
        "Todo lo incluido en Starter",
        "Capacidad ampliada hasta 250 empleados",
        "Implantación asistida de sedes, turnos y convenios",
        "Acompañamiento en la carga inicial de plantilla",
        "Soporte prioritario por email y teléfono",
        "Revisiones periódicas de uso con nuestro equipo",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      badge: "A medida",
      priceLabel: "Pide presupuesto",
      priceSuffix: "propuesta a medida",
      employeeLimit: "Más de 250 empleados",
      description:
        "Diseñado para organizaciones con gran volumen de plantilla que requieren migración asistida, formación y acompañamiento dedicado.",
      highlighted: false,
      ctaLabel: "Pide presupuesto",
      features: [
        "Todo lo incluido en Pro",
        "Empleados sin límite en plataforma",
        "Migración asistida de histórico y plantillas",
        "Acceso anticipado a módulos de Talento y Cumplimiento",
        "Formación a medida para el equipo de RR. HH.",
        "Acompañamiento y gestor de cuenta dedicado",
      ],
    },
  ],

  // Historia oficial de Empowering Humans ("Quiénes somos")
  aboutStory: {
    eyebrow: "Quiénes somos",
    title: "Nuestra historia: un sueño llamado Empowering Humans",
    paragraphs: [
      "Empowering Humans nace de un sueño familiar, de la ilusión de convertir una idea en un proyecto y de la convicción de que siempre es posible hacer las cosas de una manera diferente.",
      "Conocemos de cerca los desafíos que implica gestionar personas dentro de una organización. Sabemos que detrás de cada empresa hay equipos, historias, esfuerzos y personas que hacen posible que todo funcione. Por eso, quisimos ir más allá de desarrollar un software que facilitara y unificara los procesos de gestión de personal.",
      "Soñábamos con crear una herramienta que no solo simplificara el día a día de las empresas, sino que también aportara un valor humano a la gestión de sus equipos.",
      "Creemos que las personas son el corazón de cualquier organización y que cuidar de ellas también significa cuidar del futuro de la empresa. Por eso, nuestra filosofía se basa en encontrar el equilibrio entre las necesidades de las organizaciones y el bienestar de quienes las hacen crecer.",
      "Así nació Empowering Humans: de una familia que se atrevió a soñar, a emprender y a transformar ese sueño en una realidad. Un proyecto construido con ilusión, compromiso y muchas ganas de aportar algo positivo al mundo empresarial.",
      "Nuestro propósito es acompañar a las empresas en su crecimiento, simplificando su gestión, unificando procesos y poniendo a las personas en el lugar que merecen.",
    ],
    closingQuote:
      "Porque detrás de cada empresa hay personas, y detrás de cada persona hay un valor que merece ser reconocido.",
  },

  // Preguntas frecuentes (precio, implantación, migración de datos, permanencia, normativa)
  faqs: [
    {
      question: "¿Cómo puedo conocer el presupuesto para mi empresa?",
      answer:
        "Preparamos una propuesta personalizada para cada plan (Starter, Pro o Enterprise) según el tamaño de tu plantilla, número de sedes y necesidades operativas. Solicita una demostración o escríbenos y te enviaremos un presupuesto adaptado sin compromiso.",
    },
    {
      question: "¿Cuánto tiempo lleva implantar Empowering Humans en la empresa?",
      answer:
        "La puesta en marcha estándar se realiza en pocos días laborables. Configuramos vuestra empresa, centros de trabajo, turnos base y cuentas de administrador junto a vuestro equipo para que los empleados puedan empezar a fichar desde el primer día sin frenar la operativa.",
    },
    {
      question: "¿Nos ayudáis con la migración de datos desde Excel u otro software?",
      answer:
        "Sí. Facilitamos plantillas de importación y acompañamiento técnico para trasladar vuestro directorio de empleados, contratos y sedes sin tener que introducirlos uno a uno, minimizando errores manuales.",
    },
    {
      question: "¿Existe permanencia mínima o penalización por baja?",
      answer:
        "Definimos las condiciones contigo con total transparencia antes de empezar. En caso de baja, garantizamos el acceso y exportación de tus registros respetando la normativa vigente de conservación de datos.",
    },
    {
      question: "¿Cumple con la normativa española de registro de jornada y el RGPD?",
      answer:
        "Sí. La plataforma está diseñada específicamente para el marco laboral español: fichajes inmutables con trazabilidad de correcciones, conservación de registros durante 4 años, aceptación de RGPD y acceso diferenciado por roles.",
    },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}
