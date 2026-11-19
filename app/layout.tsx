import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "./globals.css";
import { asset, siteConfig } from "@/lib/site-config";
import { themeInitScript } from "@/components/theme-toggle";

const title = "Sistemas Javier | Software de gestión, automatización e IA";
const description =
  "Sistemas de gestión a medida, automatizaciones y asistentes con IA para comercios, gastronomía, salud y organizaciones.";

export const metadata: Metadata = {
  ...(siteConfig.url ? { metadataBase: new URL(siteConfig.url) } : {}),
  title,
  description,
  icons: { icon: asset("/icon.svg") },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: siteConfig.name,
    title,
    description,
    
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8FC" },
    { media: "(prefers-color-scheme: dark)", color: "#060A12" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
