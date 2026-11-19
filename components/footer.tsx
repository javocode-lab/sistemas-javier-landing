import Link from "next/link";
import { Container, Wordmark } from "@/components/ui";
import { navLinks } from "@/lib/data";
import { getWhatsAppHref, siteConfig, whatsappDisplay } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface pt-14 pb-10">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Wordmark />
            <p className="mt-4 leading-relaxed text-muted">{siteConfig.tagline}.</p>
            <ul className="mt-5 space-y-1 text-sm text-muted">
              <li>
                WhatsApp:{" "}
                <a href={getWhatsAppHref()} target="_blank" rel="noopener noreferrer" className="font-medium text-ink hover:text-blue">
                  {whatsappDisplay}
                </a>
              </li>
              <li>
                Email:{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="font-medium text-ink hover:text-blue">
                  {siteConfig.contactEmail}
                </a>
              </li>
            </ul>
          </div>
          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:flex sm:gap-6">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-blue">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}.
          </p>
          <p>
            Desarrollado con{" "}
            <a href={siteConfig.blacksmithUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-orange">
              Blacksmith Lab
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
