type Props = { href: string };

export default function LegacyPathRedirect({ href }: Props) {
  return (
    <main id="conteudo" tabIndex={-1} className="flex min-h-[70vh] items-center justify-center bg-[#110909] px-4">
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(href)});`,
        }}
      />
      <p className="text-center text-zinc-300">
        Este endereço passou a ser{" "}
        <a href={href} className="text-red-200 underline underline-offset-4 vernity-focus">
          Conteúdo
        </a>
        .
      </p>
    </main>
  );
}
