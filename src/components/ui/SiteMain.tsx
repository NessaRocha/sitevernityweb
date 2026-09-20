import { ReactNode } from "react";

export default function SiteMain({ children }: { children: ReactNode }) {
  return (
    <main id="conteudo" tabIndex={-1}>
      {children}
    </main>
  );
}
