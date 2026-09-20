import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import SiteMain from "@/components/ui/SiteMain";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Continuar no WhatsApp",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${siteConfig.url}/contato/sucesso/`,
  },
};

export default function ContatoSucesso() {
  return (
    <SiteMain>
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <Container>
        <div className="max-w-md mx-auto text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1
              className="text-3xl font-bold text-white mb-2"
              style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)" }}
            >
              O WhatsApp abriu com o que você escreveu.
            </h1>
            <p className="text-gray-300 mb-8">
              Confira a janela ou o aplicativo. Se não abriu, volte ao contato e envie de novo.
            </p>
          </div>

          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg vernity-focus"
            >
              Voltar ao início
            </Link>

            <Link
              href="/contato/"
              className="inline-flex min-h-11 items-center justify-center w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg vernity-focus"
            >
              Enviar outra mensagem
            </Link>
          </div>
        </div>
      </Container>
    </div>
    </SiteMain>
  );
}
