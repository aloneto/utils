import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESI Store",
  description: "E-commerce híbrido (B2B/B2C) - ESI Exata",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-white text-brand-black">
        <header className="border-b border-black/10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <div className="text-xl font-semibold tracking-tight">
              <span className="text-brand-gold">ESI</span> Store
            </div>
            <nav className="flex items-center gap-6 text-sm">
              <a href="/" className="transition-colors hover:text-brand-gold">
                Home
              </a>
              <a href="/produtos" className="transition-colors hover:text-brand-gold">
                Produtos
              </a>
              <a href="/conta" className="transition-colors hover:text-brand-gold">
                Conta
              </a>
              <a href="/carrinho" className="transition-colors hover:text-brand-gold">
                Carrinho
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t border-black/10">
          <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-black/60">
            © {new Date().getFullYear()} ESI Exata • Feito com Next.js
          </div>
        </footer>
      </body>
    </html>
  );
}
