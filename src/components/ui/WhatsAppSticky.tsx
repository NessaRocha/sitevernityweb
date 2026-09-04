export default function WhatsAppSticky() {
  const href =
    "https://wa.me/5551996138467?text=Ol%C3%A1.%20Gostaria%20de%20solicitar%20um%20diagn%C3%B3stico%20da%20Vernity%20Web.";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-event="click_whatsapp"
      data-placement="sticky"
      className="lg:hidden fixed bottom-4 right-4 z-40 min-h-12 min-w-12 px-4 rounded-full bg-red-700 text-white text-sm font-semibold shadow-lg flex items-center justify-center vernity-focus"
      aria-label="Falar no WhatsApp para solicitar diagnóstico"
    >
      WhatsApp
    </a>
  );
}
