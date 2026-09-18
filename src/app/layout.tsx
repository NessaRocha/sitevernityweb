import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "@/components/ui/Navigation";
import { globalSEO, globalViewport } from "./seo.config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  ...globalSEO,
  title: {
    default: "Vernity Web",
    template: "%s | Vernity Web"
  },
  description: "A Vernity Web cria presença digital, automações e soluções conectadas para o negócio ser encontrado, gerar oportunidades e reduzir trabalho manual.",
  applicationName: "Vernity Web",
  authors: [{ name: "Vernity Web", url: "https://vernityweb.com.br" }],
  creator: "Vernity Web",
  publisher: "Vernity Web",
  icons: {
    icon: '/assets/icons/favicon.ico',
    shortcut: '/assets/icons/favicon.ico',
    apple: '/assets/icons/favicon.ico',
  },
  // Performance and SEO optimizations
  other: {
    ...globalSEO.other,
  },
  // You can override specific global settings here if needed
};

export const viewport: Viewport = globalViewport;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          href="/assets/images/hero-motion-960.webp"
          as="image"
          type="image/webp"
          media="(max-width: 1023px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          href="/assets/images/hero-motion.webp"
          as="image"
          type="image/webp"
          media="(min-width: 1024px)"
          fetchPriority="high"
        />
        
        <meta name="theme-color" content="#180909" />
        <meta name="msapplication-TileColor" content="#180909" />
        
        <link rel="dns-prefetch" href="//wa.me" />
        <link rel="dns-prefetch" href="//instagram.com" />
        <link rel="preconnect" href="https://wa.me" crossOrigin="anonymous" />
 
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Navigation />
        <div id="conteudo" className="pt-16">
          {children}
        </div>
      </body>
    </html>
  );
}
