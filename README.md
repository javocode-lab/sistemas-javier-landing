# Sistemas Javier — web (sistemasjavier.com.ar)

Next.js 15 (export estático) + TypeScript + Tailwind v4. Tema claro azul/naranja, cursor de humo.

## Correr
npm install · npm run dev · npm run build (genera /out)

## Dónde se edita
- Textos de áreas, sistemas por rubro, proceso: lib/data.ts
- WhatsApp, email, URL, link a Blacksmith Lab: lib/site-config.ts
- Colores y estilos: app/globals.css
- Cursor de humo: components/smoke-cursor.tsx (desactivado en táctil y con "reducir movimiento")

## Formulario (Netlify Forms + WhatsApp)
Igual que la landing de Blacksmith Lab: lib/contact.ts → /__forms.html, código #SJ-MMDD-XXXX,
asunto "[SJ-WEB] Nueva consulta #… — Nombre". Función netlify/functions/on-lead.mts (variables
CALLMEBOT_APIKEY y CALLMEBOT_PHONE). Configurar en Netlify: NETLIFY_NEXT_PLUGIN_SKIP=true y la
notificación por email en Forms → Form notifications.

## Modo oscuro
Toggle en el menú (components/theme-toggle.tsx). Respeta la preferencia del sistema y recuerda la elección en localStorage ("sj-theme"). Colores del modo oscuro: bloque `.dark` en app/globals.css (paleta Blacksmith Lab).
