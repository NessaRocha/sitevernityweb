import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import CtaLink from "@/components/ui/CtaLink";
import SiteMain from "@/components/ui/SiteMain";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteMain>
    <div className="flex min-h-[70vh] items-center">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-red-500">
            404
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Esta página não existe.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            O endereço pode estar antigo ou ter sido digitado errado. As soluções
            da Vernity estão na página inicial.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <CtaLink href="/" placement="not_found">
              Ir para o início
            </CtaLink>
            <CtaLink href="/#solucoes" variant="secondary" placement="not_found">
              Ver soluções
            </CtaLink>
          </div>
        </div>
      </Container>
    </div>
    </SiteMain>
  );
}
