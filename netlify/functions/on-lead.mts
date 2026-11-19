import type { FormSubmittedEvent } from "@netlify/functions";

/**
 * Aviso por WhatsApp de cada consulta nueva de la landing.
 *
 * Netlify ejecuta este handler cuando llega un envío VERIFICADO (no spam) de un formulario.
 * El mail lo manda Netlify Forms; acá solo avisamos por WhatsApp vía CallMeBot.
 *
 * Variables de entorno (Netlify → Project configuration → Environment variables, scope "Functions"):
 *   CALLMEBOT_APIKEY  → clave que te manda el bot de CallMeBot (secreta)
 *   CALLMEBOT_PHONE   → tu número en formato internacional, ej. +5493517916085
 */

const MAX_MSG = 600;

function clip(text: string, max: number) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

export function buildMessage(d: Record<string, string>) {
  const who = clip(`${d.name || "(sin nombre)"}${d.company ? ` · ${d.company}` : ""}`, 80);
  const lines = [
    `🧩 SJ-WEB #${d.ref || "SIN-REF"}`,
    `Nueva consulta de sistemasjavier.com.ar`,
    ``,
    `👤 ${who}`,
    d.phone ? `📱 ${clip(d.phone, 40)}` : null,
    d.email ? `✉️ ${clip(d.email, 80)}` : null,
    ``,
    `💬 ${clip(d.message || "", 300)}`,
  ].filter((l): l is string => l !== null);
  const text = lines.join("\n");
  return text.length > MAX_MSG ? `${text.slice(0, MAX_MSG - 1)}…` : text;
}

export default {
  async formSubmitted(event: FormSubmittedEvent) {
    const data = event.data ?? {};

    // Solo nos interesan los envíos del formulario de contacto (tienen "ref").
    if (!data.ref) return;

    const apikey = Netlify.env.get("CALLMEBOT_APIKEY");
    const phone = Netlify.env.get("CALLMEBOT_PHONE");
    if (!apikey || !phone) {
      console.warn(`[on-lead] ${data.ref}: falta CALLMEBOT_APIKEY o CALLMEBOT_PHONE, no se envía WhatsApp.`);
      return;
    }

    const url =
      "https://api.callmebot.com/whatsapp.php" +
      `?phone=${encodeURIComponent(phone)}` +
      `&text=${encodeURIComponent(buildMessage(data))}` +
      `&apikey=${encodeURIComponent(apikey)}`;

    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      const body = (await res.text()).slice(0, 300);
      if (!res.ok) console.error(`[on-lead] ${data.ref}: CallMeBot respondió ${res.status}: ${body}`);
      else console.log(`[on-lead] ${data.ref}: WhatsApp enviado.`);
    } catch (err) {
      // El mail ya salió por Netlify Forms: un fallo acá no pierde la consulta.
      console.error(`[on-lead] ${data.ref}: error al llamar a CallMeBot`, err);
    }
  },
};
