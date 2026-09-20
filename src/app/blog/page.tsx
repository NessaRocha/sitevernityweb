import type { Metadata } from "next";
import LegacyPathRedirect from "@/sections/conteudo/LegacyPathRedirect";

export const metadata: Metadata = {
  title: "Conteúdo",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://vernityweb.com.br/conteudo/" },
};

export default function BlogIndexRedirect() {
  return <LegacyPathRedirect href="/conteudo/" />;
}
