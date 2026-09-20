import { siteConfig } from "@/data/site";

/** URL pública do Google Calendar Appointment Scheduling. Sem OAuth, secrets ou n8n. */
export const GOOGLE_APPOINTMENT_SCHEDULE_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3eRlom63HqysM3BqQtHPpoKfn5LdhdqYv5-x-RLC3phbygFZHEQmdYhXHIt7Trwco4erWW9VIp?gv=true";

export const SCHEDULE_PATH = "/agendar/";

export const schedulePageCopy = {
  eyebrow: "Conversa inicial",
  title: "Vamos entender o que seu negócio precisa evoluir.",
  body: "Reserve 30 minutos para conversarmos sobre sua presença digital, o que hoje toma tempo e o que você gostaria de melhorar.",
  topicsLabel: "A conversa pode envolver:",
  topics: [
    "site",
    "presença no Google",
    "rotina automática",
    "ferramentas conectadas",
    "atendimento",
    "de onde vêm os contatos",
  ],
  facts: [
    { label: "30 minutos" },
    { label: "Google Meet" },
    { label: "Conversa inicial" },
    { label: "Sem compromisso" },
  ],
  scheduleHeading: "Escolha um horário",
  scheduleBody: "Selecione o melhor horário disponível para conversarmos.",
  primaryCta: "Escolher um horário",
  fallbackLead: "Não conseguiu visualizar os horários?",
  fallbackCta: "Abrir agenda em nova aba",
  confirmMicrocopy:
    "Após o agendamento, você recebe a confirmação e o link da videochamada.",
  whatsappLead: "Se preferir conversar primeiro pelo WhatsApp, fale com a Vernity.",
  whatsappCta: "Prefiro falar pelo WhatsApp",
  pillarsHeading: "O que podemos analisar",
  pillars: [
    {
      title: "Encontrar",
      body: "Aparecer para quem pesquisa o que você oferece.",
    },
    {
      title: "Contato",
      body: "Site claro e um jeito fácil de pedir conversa.",
    },
    {
      title: "Automatizar",
      body: "Agenda, atendimento, lembretes e tarefas repetitivas.",
    },
    {
      title: "Acompanhar",
      body: "De onde as pessoas chegam e se pedem contato.",
    },
  ],
} as const;

const fromScheduleText = encodeURIComponent(
  "Olá. Prefiro conversar primeiro pelo WhatsApp."
);

export const vernityWhatsAppFromScheduleUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${fromScheduleText}`;

export function googleAppointmentUrl(utmContent: string): string {
  const url = new URL(GOOGLE_APPOINTMENT_SCHEDULE_URL);
  url.searchParams.set("utm_source", "vernityweb");
  url.searchParams.set("utm_medium", "site");
  url.searchParams.set("utm_campaign", "conversa-inicial");
  url.searchParams.set("utm_content", utmContent);
  return url.toString();
}
