import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ───────── Botón / link ───────── */

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className, external, arrow }: ButtonLinkProps) {
  const base =
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-display font-semibold transition-all duration-300";
  const sizes = { md: "px-5 py-2.5 text-sm", lg: "px-7 py-3.5 text-[15px] sm:text-base" };
  const variants = {
    primary:
      "bg-orange text-white shadow-[0_10px_24px_-10px_rgb(242_106_16/0.8)] hover:-translate-y-0.5 hover:bg-[#e05f0b] hover:shadow-[0_14px_30px_-10px_rgb(242_106_16/0.9)]",
    secondary: "bg-surface text-ink ring-1 ring-inset ring-line hover:ring-blue/40 hover:text-blue",
    dark: "bg-ink text-white hover:bg-blue",
  };
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );
  const cls = cn(base, sizes[size], variants[variant], className);
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/* ───────── Encabezado de sección ───────── */

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-blue">
          <span aria-hidden className="size-1.5 rounded-full bg-orange" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed text-muted text-pretty sm:text-lg">{description}</p>}
    </div>
  );
}

/* ───────── Contenedor ───────── */

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

/* ───────── Wordmark de texto (no hay logo de Sistemas Javier) ───────── */

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display font-bold tracking-tight", className)}>
      <span aria-hidden className="relative grid size-9 place-items-center rounded-xl bg-[#0b1630] text-white dark:bg-[#111A2B] dark:ring-1 dark:ring-[#1E8BFF]/40">
        <span className="text-[15px] leading-none">S</span>
        <span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-bg bg-orange" />
      </span>
      <span className="text-lg leading-none">
        Sistemas<span className="text-orange">Javier</span>
      </span>
    </span>
  );
}
