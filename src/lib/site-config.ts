/**
 * Configuración centralizada de la web comercial Empowering Humans.
 *
 * NOTA: Los valores marcados con [DUMMY] son datos provisionales a sustituir
 * cuando el cliente entregue la información definitiva.
 */

export const SITE_CONFIG = {
  brandName: "Empowering Humans",
  // [DUMMY] Sustituir por dominio definitivo en producción
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://empowering-humans-front-production.up.railway.app",
  // [DUMMY] Sustituir por URL real del login de la plataforma en producción
  appLoginUrl:
    process.env.NEXT_PUBLIC_APP_LOGIN_URL || "https://empowering-humans-front-production.up.railway.app/login",
  // Endpoint opcional del backend Laravel para guardar solicitudes en la bandeja Superadmin
  backendApiUrl: process.env.NEXT_PUBLIC_API_URL || "",

  // [DUMMY] Datos de contacto visibles en la web
  contact: {
    email: "hola@empoweringhumans.es",
    phoneDisplay: "+34 910 000 000",
    phoneHref: "tel:+34910000000",
    whatsappNumber: "34600000000",
    whatsappDisplay: "+34 600 000 000",
    whatsappMessage:
      "Hola, me gustaría solicitar información y una demo de Empowering Humans.",
    schedule: "Lunes a viernes, 9:00 – 18:30 (CET)",
  },

  // [DUMMY] Datos fiscales para Aviso Legal (LSSI-CE)
  legal: {
    companyLegalName: "Empowering Humans Technologies S.L. (Pendiente de datos definitivos)",
    cif: "B-00000000 (Pendiente)",
    address: "Paseo de la Castellana, 100, 28046 Madrid, España (Pendiente)",
    registry: "Registro Mercantil de Madrid (Pendiente de inscripción definitiva)",
    contactEmail: "hola@empoweringhumans.es",
  },

  // [DUMMY] Planes y precios orientativos (alineados al alcance real del MVP actual)
  pricingPlans: [
    {
      id: "starter",
      name: "Starter",
      badge: "Equipos en crecimiento",
      priceLabel: "Desde 3 €",
      priceSuffix: "/ empleado / mes",
      employeeLimit: "Hasta 50 empleados",
      description:
        "Todo el núcleo operativo de RR. HH. para pymes que quieren cumplir con el registro de jornada y digitalizar sus expedientes desde el primer día.",
      highlighted: false,
      ctaLabel: "Solicitar demo Starter",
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
      priceLabel: "Desde 5 €",
      priceSuffix: "/ empleado / mes",
      employeeLimit: "Hasta 250 empleados",
      description:
        "Pensado para empresas en expansión con varias sedes que necesitan puesta en marcha guiada y atención prioritaria.",
      highlighted: true,
      ctaLabel: "Solicitar demo Pro",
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
      priceSuffix: "tarifa personalizada",
      employeeLimit: "Más de 250 empleados",
      description:
        "Diseñado para organizaciones con gran volumen de plantilla que requieren migración asistida, formación y acompañamiento dedicado.",
      highlighted: false,
      ctaLabel: "Hablar con ventas",
      features: [
        "Todo lo incluido en Pro",
        "Empleados sin límite en plataforma",
        "Migración asistida de histórico y plantillas",
        "Acceso anticipado a módulos de Talento y Cumplimiento",
        "Formación a medida para el equipo de RR. HH.",
        "SLA garantizado y gestor de cuenta dedicado",
      ],
    },
  ],

  // [DUMMY] Logos de clientes de ejemplo
  clientLogos: [
    { name: "MCI Finance", sector: "Servicios Financieros" },
    { name: "Grupo Meridiano", sector: "Logística y Distribución" },
    { name: "Norte Salud", sector: "Clínicas y Bienestar" },
    { name: "Vértice Industrial", sector: "Ingeniería" },
    { name: "Solaria Retail", sector: "Comercio Minorista" },
  ],

  // [DUMMY] Testimonios y caso de éxito
  testimonials: [
    {
      quote:
        "Pasamos de perseguir hojas de Excel cada fin de mes a tener todos los fichajes, sedes y contratos cuadrados en una sola vista. En la última revisión interna tuvimos toda la documentación lista en minutos.",
      author: "Elena Navarro",
      role: "Directora de RR.HH.",
      company: "MCI Finance S.L.",
      metric: "102 empleados digitalizados en 1 semana",
    },
    {
      quote:
        "Lo que más valoramos es que los empleados fichan y firman sus documentos desde el móvil sin llamadas constantes a administración. El equipo de soporte nos acompañó en toda la carga inicial.",
      author: "Javier Morales",
      role: "Responsable de Operaciones",
      company: "Grupo Meridiano",
      metric: "4 centros de trabajo centralizados",
    },
  ],

  // Preguntas frecuentes (precio, implantación, migración de datos, permanencia)
  faqs: [
    {
      question: "¿Cómo funciona el precio y qué incluye la suscripción?",
      answer:
        "Nuestros planes se adaptan al número de empleados activos en la plataforma (Starter, Pro y Enterprise). Todos incluyen alojamiento seguro en la nube, actualizaciones normativas, copias de seguridad y soporte técnico. Durante la demo preparamos un presupuesto cerrado según vuestro tamaño y sedes.",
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
        "No exigimos permanencias abusivas. Puedes contratar en modalidad mensual o anual (con condiciones preferentes en pago anual) y, en caso de baja, garantizamos el acceso y exportación de tus registros respetando la normativa vigente de conservación de datos.",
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
