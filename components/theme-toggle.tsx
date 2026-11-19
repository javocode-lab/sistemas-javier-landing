"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export const THEME_KEY = "sj-theme";

/**
 * Script que corre ANTES de pintar la página (va en <head>):
 * aplica el tema guardado o, si no hay, el del sistema operativo. Evita el "flash" de tema claro.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      /* almacenamiento no disponible: el cambio vale para esta visita */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Activar modo claro" : "Activar modo oscuro"}
      aria-pressed={dark}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className={cn(
        "relative inline-flex size-12 items-center justify-center overflow-hidden rounded-full bg-surface text-ink ring-1 ring-inset ring-line transition-colors hover:text-blue",
        className,
      )}
    >
      <Sun
        aria-hidden
        className={cn("absolute size-5 transition-all duration-500", dark ? "translate-y-0 rotate-0 opacity-100 text-orange" : "-translate-y-8 rotate-90 opacity-0")}
      />
      <Moon
        aria-hidden
        className={cn("absolute size-5 transition-all duration-500", dark ? "translate-y-8 -rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100")}
      />
    </button>
  );
}
