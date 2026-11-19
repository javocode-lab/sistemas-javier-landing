export type ContactPayload = {
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
};

export type ContactResult = { ok: true; ref: string } | { ok: false; error: string };

/** Nombre del formulario en Netlify Forms. Debe coincidir con public/__forms.html. */
export const FORM_NAME = "contacto";

/** Prefijo para filtrar avisos en Gmail y WhatsApp. */
export const LEAD_TAG = "SJ-WEB";

/**
 * Identificador corto y legible de la consulta, ej. "SJ-1116-4F2A".
 * Sirve para encontrar la misma consulta en el mail, en WhatsApp y en el panel de Netlify.
 */
export function createLeadRef(date = new Date()) {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const rand = Math.random().toString(16).slice(2, 6).toUpperCase().padEnd(4, "0");
  return `SJ-${mm}${dd}-${rand}`;
}

/**
 * Envía la consulta a Netlify Forms (AJAX, URL-encoded).
 * Netlify guarda la consulta, filtra spam, manda el mail de aviso y dispara
 * la función netlify/functions/on-lead.mts, que avisa por WhatsApp.
 */
export async function submitContact(payload: ContactPayload, honeypot = ""): Promise<ContactResult> {
  const ref = createLeadRef();
  const subject = `[${LEAD_TAG}] Nueva consulta #${ref} — ${payload.name.trim()}`;

  const body = new URLSearchParams({
    "form-name": FORM_NAME,
    "bot-field": honeypot,
    ref,
    subject,
    name: payload.name.trim(),
    company: payload.company.trim(),
    phone: payload.phone.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
  });

  try {
    const res = await fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    return { ok: true, ref };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Error de red" };
  }
}
