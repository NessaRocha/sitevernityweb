import { siteConfig } from "@/data/site";

/** URL pública do Google Calendar Appointment Scheduling. Sem OAuth, secrets ou n8n. */
export const GOOGLE_APPOINTMENT_SCHEDULE_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3eRlom63HqysM3BqQtHPpoKfn5LdhdqYv5-x-RLC3phbygFZHEQmdYhXHIt7Trwco4erWW9VIp?gv=true";

export const SCHEDULE_PATH = "/agendar/";

export const schedulePageCopy = {
  eyebrow: "Conversa inicial",
  title: "Vamos entender o que seu negócio precisa evoluir.",
  body: "Reserve 30 minutos para conversarmos sobre sua presença digital, seus processos e os pontos que podem ser melhorados com tecnologia.",
  topicsLabel: "A conversa pode envolver:",
  topics: ["site", "SEO", "automações", "integrações", "atendimento", "mensuração"],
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
    "Após o agendamento, você receberá a confirmação da reunião e as informações de acesso.",
  whatsappLead: "Se preferir conversar primeiro pelo WhatsApp, fale com a Vernity.",
  whatsappCta: "Prefiro falar pelo WhatsApp",
  pillarsHeading: "O que podemos analisar",
  pillars: [
    {
      title: "Encontrar",
      body: "SEO, busca local e presença no Google.",
    },
    {
      title: "Converter",
      body: "Site, páginas, jornada e oportunidades de contato.",
    },
    {
      title: "Automatizar",
      body: "Agenda, atendimento, lembretes e tarefas repetitivas.",
    },
    {
      title: "Medir",
      body: "Origem dos acessos, comportamento e conversões.",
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
