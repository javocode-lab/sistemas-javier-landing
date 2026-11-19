"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { niches } from "@/lib/data";
import { getWhatsAppHref, hasWhatsApp } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SystemsSection() {
  const [active, setActive] = useState(niches[0].id);
  const niche = niches.find((n) => n.id === active) ?? niches[0];

  return (
    <section id="sistemas" aria-labelledby="sistemas-title" className="relative overflow-hidden border-y border-line bg-surface py-20 sm:py-28">
      <div aria-hidden className="absolute inset-0 bg-dots opacity-60 [mask-image:linear-gradient(180deg,black,transparent_35%)]" />
      <Container className="relative">
        <SectionHeading
          id="sistemas-title"
          eyebrow="Sistemas por rubro"
          title={
            <>
              Soluciones pensadas para <span className="text-gradient">tu tipo de negocio.</span>
            </>
          }
          description="Cada sistema se adapta a tu forma de trabajar. Elegí tu rubro y consultame por el que te interese: te cuento cómo funcionaría en tu caso."
        />

        {/* Selector de rubro */}
        <div className="mt-10 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div role="tablist" aria-label="Rubros" className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {niches.map(({ id, title, icon: Icon }) => {
              const isActive = id === active;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${id}`}
                  onClick={() => setActive(id)}
                  className={cn(
                    "inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-all",
                    isActive
                      ? "bg-ink text-bg shadow-[0_10px_24px_-12px_rgb(11_22_48/0.6)]"
                      : "bg-surface-2 text-muted hover:bg-sky hover:text-blue",
                  )}
                >
                  <Icon aria-hidden className={cn("size-4", isActive && "text-orange")} />
                  {title}
                </button>
              );
            })}
          </div>
        </div>

        <div role="tabpanel" id={`panel-${niche.id}`} aria-labelledby={`tab-${niche.id}`} className="mt-8">
          <p className="max-w-2xl text-muted">{niche.description}</p>

          <ul key={niche.id} className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {niche.systems.map(({ name, description, features, icon: Icon }) => (
              <li key={name} className="animate-[fadeIn_.4s_ease]">
                <article className="card card-hover group flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-sky text-blue transition-colors group-hover:bg-peach group-hover:text-orange-deep">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-semibold text-blue">A medida</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{name}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {features.map((f) => (
                      <li key={f} className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink/80">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={getWhatsAppHref(`Hola, me interesa el sistema "${name}" (${niche.title}). ¿Me contás cómo funcionaría en mi negocio?`)}
                    target={hasWhatsApp() ? "_blank" : undefined}
                    rel={hasWhatsApp() ? "noopener noreferrer" : undefined}
                    className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 font-display text-sm font-semibold text-blue transition-colors hover:text-orange"
                  >
                    <MessageCircle aria-hidden className="size-4" />
                    Consultar por este sistema
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 text-sm text-muted">¿Tu rubro no está en la lista? Igual contame: muchos sistemas se adaptan a otros negocios.</p>
      </Container>
    </section>
  );
}
