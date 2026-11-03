"use client";

import { FormEvent, useState } from "react";
import CtaLink from "@/components/ui/CtaLink";
import { contatoPageCopy as copy } from "@/data/contato";
import { siteConfig } from "@/data/site";
import { homepageContent } from "@/views/homepage/data";
import { isNeedInterestId, readNeedInterestFromLocation } from "@/lib/needInterest";
import { sendGenerateLead } from "@/lib/ga4";
import styles from "./ContatoForm.module.css";

type Field = "name" | "business" | "channel" | "problem";

const empty = { name: "", business: "", channel: "", problem: "", company: "", consent: false };

function validate(values: typeof empty): Partial<Record<Field | "consent", string>> {
  const next: Partial<Record<Field | "consent", string>> = {};
  if (!values.name.trim()) next.name = copy.errors.name;
  if (!values.business.trim()) next.business = copy.errors.business;
  if (!values.channel.trim()) next.channel = copy.errors.channel;
  if (!values.problem.trim()) next.problem = copy.errors.problem;
  if (!values.consent) next.consent = copy.errors.consent;
  return next;
}

function buildWhatsAppMessage(values: typeof empty): string {
  const lines = [
    "Olá. Gostaria de falar com a Vernity Web.",
    `Nome: ${values.name.trim()}`,
    `Negócio: ${values.business.trim()}`,
    `Como falar: ${values.channel.trim()}`,
    `O que preciso melhorar: ${values.problem.trim()}`,
    "Aceite da política de privacidade: sim",
    `Quando: ${new Date().toISOString()}`,
  ];
  const needId = readNeedInterestFromLocation();
  if (isNeedInterestId(needId)) {
    const need = homepageContent.solutions.needs.find((item) => item.id === needId);
    if (need) lines.push(`Necessidade indicada no site: ${need.label}.`);
  }
  return lines.join("\n");
}

export default function ContatoForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field | "consent", string>>>({});
  const [started, setStarted] = useState(false);
  const [opening, setOpening] = useState(false);

  const markStart = () => {
    if (!started) setStarted(true);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (opening) return;
    if (values.company.trim()) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const order: Array<Field | "consent"> = ["name", "business", "channel", "problem", "consent"];
    const firstInvalid = order.find((key) => nextErrors[key]);
    if (firstInvalid) {
      const focusId = firstInvalid === "consent" ? copy.consent.id : copy.fields[firstInvalid].id;
      document.getElementById(focusId)?.focus();
      return;
    }
    const url = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(values))}`;
    setOpening(true);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (opened) sendGenerateLead();
    window.setTimeout(() => setOpening(false), 2000);
  };

  const fieldMap = copy.fields;

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={onSubmit}
      aria-describedby="contato-envio"
      data-event={started ? "start_form" : undefined}
      data-placement="contato"
    >
      {Object.values(errors).some(Boolean) ? (
        <p id="contato-erros" className={styles.error} role="alert">
          Complete os campos destacados para enviar.
        </p>
      ) : null}
      {(Object.keys(fieldMap) as Field[]).map((key) => {
        const field = fieldMap[key];
        const error = errors[key];
        const errorId = `${field.id}-erro`;
        const describedBy = error ? `${field.id}-dica ${errorId}` : `${field.id}-dica`;
        const shared = {
          id: field.id,
          name: key,
          required: true,
          className: `${styles.input} vernity-focus`,
          value: values[key],
          "aria-required": true,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
          onFocus: markStart,
          onChange: (event: { target: { value: string } }) => {
            setValues((current) => ({ ...current, [key]: event.target.value }));
            if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
          },
        };
        return (
          <div key={key} className={styles.field}>
            <label htmlFor={field.id}>{field.label}</label>
            {key === "problem" ? (
              <textarea {...shared} rows={5} className={`${styles.input} ${styles.area} vernity-focus`} />
            ) : (
              <input {...shared} type="text" autoComplete={key === "name" ? "name" : "off"} />
            )}
            <p id={`${field.id}-dica`} className={styles.hint}>
              {field.hint}
            </p>
            {error ? (
              <p id={errorId} className={styles.error}>
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      <div className={styles.honey} aria-hidden="true">
        <input
          id="contato-empresa"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          hidden
          value={values.company}
          onChange={(event) => setValues((current) => ({ ...current, company: event.target.value }))}
        />
      </div>

      <div className={styles.consent}>
        <input
          id={copy.consent.id}
          name="consent"
          type="checkbox"
          required
          className={`${styles.check} vernity-focus`}
          checked={values.consent}
          aria-required="true"
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? `${copy.consent.id}-erro` : undefined}
          onChange={(event) => {
            setValues((current) => ({ ...current, consent: event.target.checked }));
            if (errors.consent) setErrors((current) => ({ ...current, consent: undefined }));
          }}
        />
        <div>
          <label htmlFor={copy.consent.id}>{copy.consent.label}</label>
          <p className={styles.policyWrap}>
            <a href="/privacidade/" className={`${styles.policy} vernity-focus`}>
              {copy.consent.linkLabel}
            </a>
          </p>
        </div>
      </div>
      {errors.consent ? (
        <p id={`${copy.consent.id}-erro`} className={styles.error}>
          {errors.consent}
        </p>
      ) : null}

      <p id="contato-envio" className={styles.note}>{copy.sendHint}</p>
      <div className={styles.actions}>
        <button
          type="submit"
          className={`${styles.submit} vernity-focus`}
          data-event="contact_intent"
          data-placement="contato"
          disabled={opening}
        >
          {copy.submit}
        </button>
        <CtaLink href="/agendar/" variant="secondary" placement="contato" eventName="scheduling_interest">
          {copy.schedule}
        </CtaLink>
      </div>
    </form>
  );
}
