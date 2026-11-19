import { ButtonLink, Container } from "@/components/ui";
import { getWhatsAppHref, hasWhatsApp } from "@/lib/site-config";

export function CTASection() {
  return (
    <section aria-labelledby="cta-title" className="relative pb-20 sm:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-blue via-[#2f5fe0] to-[#5a4bd8] px-6 py-14 text-center text-white sm:px-12 lg:py-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.18)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse,black,transparent_75%)]" />
          <div aria-hidden className="absolute -bottom-24 left-1/2 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(242_106_16/0.55),transparent_65%)]" />
          <h2 id="cta-title" className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight text-balance sm:text-5xl">
            ¿Querés ver cómo funcionaría en tu negocio?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
            Contame qué necesitás resolver y te propongo una solución concreta, sin compromiso.
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href={getWhatsAppHref("Hola, quiero ver cómo funcionaría un sistema en mi negocio.")}
              external={hasWhatsApp()}
              size="lg"
              arrow
            >
              Escribime por WhatsApp
            </ButtonLink>
            <ButtonLink href="#contacto" variant="secondary" size="lg" className="!bg-white/10 !text-white !ring-white/30 hover:!bg-surface hover:!text-ink">
              Dejar una consulta
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
