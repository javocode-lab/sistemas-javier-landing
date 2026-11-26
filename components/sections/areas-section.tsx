import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { areas, highlights } from "@/lib/data";
import { cn } from "@/lib/utils";

export function AreasSection() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="servicios-title"
          eyebrow="Servicios"
          title={
            <>
              Soluciones digitales para <span className="text-gradient">emprendedores y pequeños negocios.</span>
            </>
          }
          description="Empezamos por lo que más necesitás, con trato directo."
        />

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          {areas.map(({ title, description, icon: Icon, accent }, i) => (
            <Reveal key={title} delay={(i % 3) * 100} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
              <article className="card card-hover relative h-full overflow-hidden p-7 sm:p-9">
                <div
                  aria-hidden
                  className={cn(
                    "absolute -right-16 -top-16 size-48 rounded-full",
                    accent === "blue" ? "bg-[radial-gradient(circle,rgb(61_139_255/0.18),transparent_70%)]" : "bg-[radial-gradient(circle,rgb(242_106_16/0.16),transparent_70%)]",
                  )}
                />
                <span
                  className={cn(
                    "relative grid size-14 place-items-center rounded-2xl",
                    accent === "blue" ? "bg-sky text-blue" : "bg-peach text-orange-deep",
                  )}
                >
                  <Icon aria-hidden className="size-7" />
                </span>
                <h3 className="relative mt-6 font-display text-2xl font-bold">{title}</h3>
                <p className="relative mt-3 leading-relaxed text-muted">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <ul className="mt-5 grid gap-5 sm:grid-cols-3">
          {highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={150 + i * 80}>
              <div className="h-full rounded-2xl border border-dashed border-blue/25 bg-surface/60 p-6">
                <p className="font-display font-bold">{h.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
