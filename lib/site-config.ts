/**
 * Configuración central del sitio Sistemas Javier.
 * Sin datos personales: solo marca, contacto comercial y enlaces.
 */
export const siteConfig = {
  name: "Sistemas Javier",
  tagline: "Soluciones digitales para emprendedores y pequeños negocios",
  url: "https://sistemasjavier.com.ar",

  /** Número en formato internacional sin "+" ni espacios. */
  whatsappNumber: "5493517916085",
  whatsappDefaultMessage: "Hola, vi la web de Sistemas Javier y quiero hacer una consulta.",

  contactEmail: "javocode@gmail.com",

  /** Blacksmith Lab: laboratorio de software donde se desarrollan los proyectos. */
  blacksmithUrl: "https://blacksmith-lab-landing.netlify.app",

  /** Solo enlaces reales. Si está vacío, el footer no muestra redes. */
  socialLinks: [] as { label: string; href: string }[],
} as const;

export function getWhatsAppHref(message: string = siteConfig.whatsappDefaultMessage) {
  if (!siteConfig.whatsappNumber) return "#contacto";
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappDisplay = "+54 9 351 791-6085";
export const hasWhatsApp = () => Boolean(siteConfig.whatsappNumber);

/** Prefijo para assets en /public. Vacío en producción; "." solo para la vista previa empaquetada. */
export const assetBase = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";
export const asset = (path: string) => `${assetBase}${path}`;
