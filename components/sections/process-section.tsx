import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { processSteps } from "@/lib/data";

export function ProcessSection() {
  return (
    <section id="como-trabajo" aria-labelledby="proceso-title" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="proceso-title"
          eyebrow="Cómo trabajo"
          align="center"
          title={
            <>
              De la charla al sistema <span className="text-gradient">funcionando.</span>
            </>
          }
          description="Un proceso simple y transparente, para que sepas en todo momento en qué etapa estamos."
        />

        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-[2.1rem] hidden h-1 rounded-full bg-gradient-to-r from-blue via-[#6a5cff] to-orange opacity-25 lg:block" />
          {processSteps.map((s, i) => (
            <Reveal as="li" key={s.number} delay={i * 110} className="relative">
              <div className="card h-full p-6">
                <span
                  className={
                    "relative z-10 grid size-11 place-items-center rounded-full font-display text-sm font-bold text-white " +
                    (i === processSteps.length - 1 ? "bg-orange" : "bg-blue")
                  }
                >
                  {s.number}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
