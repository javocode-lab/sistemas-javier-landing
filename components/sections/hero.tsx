import { ButtonLink, Container } from "@/components/ui";
import { getWhatsAppHref, hasWhatsApp } from "@/lib/site-config";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* Fondo: grilla + manchas de color suaves */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_60%_30%,black_15%,transparent_70%)]" />
      <div aria-hidden className="absolute -z-10 -right-40 -top-32 size-[38rem] rounded-full bg-[radial-gradient(circle,rgb(61_139_255/0.22),transparent_65%)]" />
      <div aria-hidden className="absolute -z-10 -left-40 top-1/2 size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(242_106_16/0.14),transparent_65%)]" />

      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-bg" />

      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-medium text-muted shadow-sm ring-1 ring-line">
            <span aria-hidden className="pulse-soft size-2 rounded-full bg-orange" />
            Software · Automatización · IA
          </p>

          <h1 id="hero-title" className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]">
            Sistemas que <span className="text-gradient">ordenan</span> tu negocio.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty sm:text-xl">
            Desarrollo software de gestión, automatizaciones y asistentes con IA para comercios, gastronomía, salud y
            organizaciones. Hecho a medida, sin vueltas.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#sistemas" size="lg" arrow>
              Ver sistemas
            </ButtonLink>
            <ButtonLink href={getWhatsAppHref()} external={hasWhatsApp()} variant="secondary" size="lg">
              Contame qué necesitás
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted">
            {["Sistemas a medida", "Desarrollo por etapas", "Trato directo"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden className="grid size-5 place-items-center rounded-full bg-sky text-[11px] text-blue">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <HeroTerminal />
      </Container>
    </section>
  );
}

/** Ventana de terminal (diseño del sitio anterior, conservado tal cual). */
function HeroTerminal() {
  return (
    <div className="sjx-art" aria-label="Ilustración abstracta de soluciones digitales" role="img">
      <div className="sjx-glow" />
      <div className="sjx-window">
        <div className="sjx-top">
          <i />
          <i />
          <i />
          <span>sistemas-javier / soluciones</span>
        </div>
        <div className="sjx-line first">
          <span>&gt;</span> detectar_problema()
        </div>
        <div className="sjx-line muted">{"// Entender cómo trabajás hoy"}</div>
        <div className="sjx-line">
          <span>&gt;</span> diseñar_solucion()
        </div>
        <div className="sjx-line muted">{"// Software adaptado a tu necesidad"}</div>
        <div className="sjx-line">
          <span>&gt;</span> simplificar_procesos()
        </div>
        <div className="sjx-line success">✓ Listo para avanzar</div>
      </div>
      <div className="sjx-float one">⚙️ Automatizaciones</div>
      <div className="sjx-float two">▣ Sistemas de gestión</div>
    </div>
  );
}
