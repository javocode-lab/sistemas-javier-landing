"use client";

import { useState } from "react";
import { CircleCheck, Mail, MessageCircle, Send } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { FORM_NAME, submitContact, type ContactPayload } from "@/lib/contact";
import { getWhatsAppHref, hasWhatsApp, siteConfig, whatsappDisplay } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<keyof ContactPayload, string>>;
const empty: ContactPayload = { name: "", company: "", phone: "", email: "", message: "" };

function validate(v: ContactPayload): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Decime tu nombre.";
  if (!v.phone.trim() && !v.email.trim()) {
    e.phone = "Dejame un WhatsApp o un email para responderte.";
    e.email = "Dejame un WhatsApp o un email para responderte.";
  }
  if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Revisá el formato del email.";
  if (v.message.trim().length < 10) e.message = "Contame un poco más (al menos 10 caracteres).";
  return e;
}

const inputCls =
  "w-full rounded-xl bg-surface-2/60 px-4 py-3 text-base text-ink placeholder:text-muted/70 ring-1 ring-inset ring-line transition focus:bg-surface focus:outline-none focus:ring-2 focus:ring-blue aria-[invalid=true]:ring-orange";

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-muted">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-orange-deep">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactSection() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [ref, setRef] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const set = (k: keyof ContactPayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    const res = await submitContact(values, honeypot);
    if (res.ok) {
      setRef(res.ref);
      setStatus("sent");
      setValues(empty);
    } else setStatus("error");
  }

  const a11y = (k: keyof ContactPayload) => ({
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="relative pb-24 sm:pb-32">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contacto-title"
            eyebrow="Contacto"
            title={
              <>
                Contame qué <span className="text-gradient">necesitás.</span>
              </>
            }
            description="Con una descripción breve alcanza. Te respondo para entender tu caso y ver la mejor forma de resolverlo."
          />
          <div className="mt-8 space-y-3">
            {hasWhatsApp() && (
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-hover flex items-center gap-4 !rounded-2xl p-4"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-peach text-orange-deep">
                  <MessageCircle aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">WhatsApp</span>
                  <span className="block font-semibold">{whatsappDisplay}</span>
                </span>
              </a>
            )}
            {siteConfig.contactEmail && (
              <a href={`mailto:${siteConfig.contactEmail}`} className="card card-hover flex items-center gap-4 !rounded-2xl p-4">
                <span className="grid size-11 place-items-center rounded-xl bg-sky text-blue">
                  <Mail aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Email</span>
                  <span className="block font-semibold">{siteConfig.contactEmail}</span>
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="card p-6 sm:p-9">
          {status === "sent" ? (
            <div role="status" className="flex min-h-80 flex-col items-center justify-center text-center">
              <CircleCheck aria-hidden className="size-14 text-orange" />
              <h3 className="mt-5 font-display text-2xl font-bold">¡Gracias! Recibí tu consulta.</h3>
              <p className="mt-3 max-w-sm text-muted">Te respondo a la brevedad.</p>
              {ref && (
                <p className="mt-5 rounded-full bg-sky px-4 py-2 font-display text-sm text-blue">
                  Nº de consulta: <span className="font-bold">#{ref}</span>
                </p>
              )}
              <button type="button" onClick={() => setStatus("idle")} className="mt-6 min-h-11 text-sm font-semibold text-blue underline underline-offset-4">
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form name={FORM_NAME} method="POST" noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <input type="hidden" name="form-name" value={FORM_NAME} />
              <p className="hidden" aria-hidden="true">
                <label>
                  No completar: <input name="bot-field" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                </label>
              </p>
              <Field id="name" label="Nombre" error={errors.name}>
                <input id="name" name="name" autoComplete="name" className={inputCls} value={values.name} onChange={set("name")} {...a11y("name")} />
              </Field>
              <Field id="company" label="Negocio / empresa" optional>
                <input id="company" name="company" autoComplete="organization" className={inputCls} value={values.company} onChange={set("company")} />
              </Field>
              <Field id="phone" label="WhatsApp o teléfono" error={errors.phone}>
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputCls} value={values.phone} onChange={set("phone")} {...a11y("phone")} />
              </Field>
              <Field id="email" label="Email" error={errors.email}>
                <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className={inputCls} value={values.email} onChange={set("email")} {...a11y("email")} />
              </Field>
              <div className="sm:col-span-2">
                <Field id="message" label="¿Qué necesitás resolver?" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Por ejemplo: quiero controlar el stock y las ventas desde el celular."
                    className={cn(inputCls, "resize-y")}
                    value={values.message}
                    onChange={set("message")}
                    {...a11y("message")}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 font-display font-semibold text-white shadow-[0_10px_24px_-10px_rgb(242_106_16/0.8)] transition hover:bg-[#e05f0b] disabled:opacity-60"
                >
                  {status === "sending" ? "Enviando…" : "Enviar consulta"}
                  <Send aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
                {status === "error" && (
                  <p role="alert" className="mt-3 text-sm text-orange-deep">
                    No pude recibir la consulta. Probá de nuevo en unos minutos o escribime por WhatsApp.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
