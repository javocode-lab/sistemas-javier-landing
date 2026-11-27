import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bot,
  CalendarClock,
  ClipboardCheck,
  Code2,
  FileSearch,
  HandCoins,
  HeartPulse,
  Landmark,
  Package,
  QrCode,
  ReceiptText,
  Store,
  Users,
  UtensilsCrossed,
  Share2,
  Clapperboard,
  Megaphone,
  FileText,
  Globe,
  Workflow,
} from "lucide-react";

/* ───────────────────────── Navegación ───────────────────────── */

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sistemas", href: "#sistemas" },
  { label: "Cómo trabajo", href: "#como-trabajo" },
  { label: "Contacto", href: "#contacto" },
];

/* ───────────────────────── Áreas de servicio ───────────────────────── */

export type Area = { title: string; description: string; icon: LucideIcon; accent: "blue" | "orange" };

export const areas: Area[] = [
  {
    title: "Redes Sociales",
    description: "Contenido y gestión de redes con identidad propia.",
    icon: Share2,
    accent: "blue",
  },
  {
    title: "Diseño, Edición de Imágenes y Videos",
    description: "Piezas visuales y videos que comunican tu marca.",
    icon: Clapperboard,
    accent: "orange",
  },
  {
    title: "Marketing Digital",
    description: "Estrategia y acciones para que te encuentren y te elijan.",
    icon: Megaphone,
    accent: "blue",
  },
  {
    title: "Turnos y Reservas",
    description: "Turnos y reservas online, sin agenda en papel ni idas y vueltas por mensaje.",
    icon: CalendarClock,
    accent: "orange",
  },
  {
    title: "Chatbots e Inteligencia Artificial",
    description: "Asistentes que responden consultas frecuentes y ayudan a vender, también por WhatsApp.",
    icon: Bot,
    accent: "blue",
  },
  {
    title: "Sistemas de gestión a medida",
    description: "Software que se adapta a cómo trabaja tu negocio, no al revés.",
    icon: Code2,
    accent: "orange",
  },
  {
    title: "Páginas Web",
    description: "Tu página web para mostrar lo que hacés y que te contacten fácil.",
    icon: Globe,
    accent: "blue",
  },
  {
    title: "Automatizaciones de Procesos",
    description: "Conecto tus herramientas y elimino tareas repetitivas.",
    icon: Workflow,
    accent: "orange",
  },
  {
    title: "Edición y Redacción de Currículum Vitae (CV)",
    description: "Redacción y edición de CV para que muestres tu experiencia con claridad.",
    icon: FileText,
    accent: "blue",
  },
];

/* ───────────────────────── Sistemas por rubro ───────────────────────── */

export type SystemItem = {
  name: string;
  description: string;
  features: string[];
  icon: LucideIcon;
};

export type Niche = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  systems: SystemItem[];
};

/**
 * Catálogo de sistemas por rubro. No hay demos públicas todavía:
 * cada tarjeta invita a consultar por WhatsApp. No marcar nada como "demo activa".
 */
export const niches: Niche[] = [
  {
    id: "salud-servicios",
    title: "Salud y servicios profesionales",
    description: "Para consultorios, prestadores y estudios que manejan agenda y documentación.",
    icon: HeartPulse,
    systems: [
      {
        name: "Turnos y agenda online",
        description: "Reservas online con recordatorios automáticos para reducir ausencias.",
        features: ["Agenda por profesional", "Reservas online", "Recordatorios por WhatsApp"],
        icon: CalendarClock,
      },
      {
        name: "Gestión de consultorios y centros de salud",
        description: "Organización de pacientes, profesionales y prestaciones en un solo sistema.",
        features: ["Legajos", "Planificación", "Control operativo"],
        icon: ClipboardCheck,
      },
      {
        name: "Auditoría de documentación",
        description: "Revisión de documentos PDF para detectar faltantes y errores antes de presentar.",
        features: ["Lectura de PDFs", "Controles automáticos", "Reporte de observaciones"],
        icon: FileSearch,
      },
    ],
  },
  {
    id: "comercios",
    title: "Comercios y emprendimientos",
    description: "Para ordenar ventas, stock y clientes sin depender de planillas ni cuadernos.",
    icon: Store,
    systems: [
      {
        name: "Ventas y control de stock",
        description: "Punto de venta con inventario al día y alertas de reposición.",
        features: ["Caja y ventas", "Stock por producto", "Alertas de faltantes"],
        icon: Package,
      },
      {
        name: "Gestión de clientes",
        description: "Clientes, consultas y presupuestos con seguimiento, para que nada quede olvidado.",
        features: ["Historial por cliente", "Presupuestos", "Recordatorios"],
        icon: Users,
      },
      {
        name: "Tableros y reportes",
        description: "Los números de tu negocio claros, en un solo lugar.",
        features: ["Ventas por período", "Productos más vendidos", "Exportación a Excel"],
        icon: BarChart3,
      },
    ],
  },
  {
    id: "gastronomia",
    title: "Gastronomía",
    description: "Para bares, restaurantes y cafeterías que quieren atender más rápido.",
    icon: UtensilsCrossed,
    systems: [
      {
        name: "Carta digital con QR",
        description: "Menú online que actualizás al instante desde el celular.",
        features: ["Precios siempre al día", "Fotos y categorías", "Sin reimprimir cartas"],
        icon: QrCode,
      },
      {
        name: "Comandas y caja",
        description: "Pedidos de mesa a cocina y barra, con control de caja.",
        features: ["Pedidos por mesa", "Pantalla de cocina", "Cierre de caja"],
        icon: ReceiptText,
      },
    ],
  },
  {
    id: "finanzas-organizaciones",
    title: "Préstamos y cobranzas",
    description: "Para prestamistas que necesitan controlar cuotas, cobranzas y vencimientos.",
    icon: Landmark,
    systems: [
      {
        name: "Créditos y cobranzas",
        description: "Préstamos, cuotas y cobranzas con alertas de vencimiento.",
        features: ["Plan de cuotas", "Estado de cada cliente", "Avisos de vencimiento"],
        icon: HandCoins,
      },
      {
        name: "Asistente con IA",
        description: "Un asistente que responde consultas frecuentes y deriva lo importante a una persona.",
        features: ["WhatsApp y web", "Respuestas 24/7", "Derivación a humano"],
        icon: Bot,
      },
    ],
  },
];

/* ───────────────────────── Proceso ───────────────────────── */

export const processSteps = [
  { number: "01", title: "Charlamos", description: "Me contás cómo trabajás y qué te gustaría mejorar." },
  { number: "02", title: "Propuesta", description: "Te presento una solución concreta, con alcance y tiempos claros." },
  { number: "03", title: "Desarrollo", description: "Construyo el sistema en etapas y lo vas viendo avanzar." },
  { number: "04", title: "Puesta en marcha", description: "Lo dejo funcionando y te acompaño en el uso real." },
];

/* ───────────────────────── Diferenciales cortos ───────────────────────── */

export const highlights = [
  { title: "A tu medida", text: "Nada de sistemas genéricos que te obligan a cambiar tu forma de trabajar." },
  { title: "Paso a paso", text: "Empiezo por lo que más te duele y el sistema crece desde ahí." },
  { title: "Trato directo", text: "Hablás con quien desarrolla tu sistema, sin intermediarios." },
];
