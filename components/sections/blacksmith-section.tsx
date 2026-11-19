import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui";
import { asset, siteConfig } from "@/lib/site-config";

/** Mención a Blacksmith Lab: el laboratorio de software donde se desarrollan los proyectos. */
export function BlacksmithSection() {
  return (
    <section aria-labelledby="blacksmith-title" className="relative pb-20 sm:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#060A12] ring-1 ring-transparent dark:ring-[#1E8BFF]/25 px-6 py-10 text-white sm:px-12 sm:py-14">
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-[radial-gradient(circle,rgb(255_122_26/0.35),transparent_65%)]" />
          <div aria-hidden className="absolute -bottom-32 left-10 -z-10 size-80 rounded-full bg-[radial-gradient(circle,rgb(30_139_255/0.3),transparent_65%)]" />
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            <Image
              src={asset("/brand/blacksmith-icon.png")}
              alt="Isotipo de Blacksmith Lab"
              width={512}
              height={512}
              className="h-auto w-24 drop-shadow-[0_10px_30px_rgb(255_122_26/0.35)] sm:w-28"
            />
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#3CC8FF]">Respaldo técnico</p>
              <h2 id="blacksmith-title" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Los proyectos se forjan en <span className="text-[#FF7A1A]">Blacksmith Lab</span>
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-white/70">
                Blacksmith Lab es el laboratorio de software donde diseño y construyo cada sistema: método de trabajo,
                buenas prácticas y foco en soluciones que se usan de verdad.
              </p>
            </div>
            <a
              href={siteConfig.blacksmithUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3 font-display text-sm font-semibold ring-1 ring-inset ring-white/20 transition hover:bg-white hover:text-[#060A12]"
            >
              Conocer Blacksmith Lab
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
