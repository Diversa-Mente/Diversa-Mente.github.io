import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import LogoCompleto from "./components/LogoCompleto";
import MenuNavegacion from "./components/MenuNavegacion";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DiversaMente - Herramientas para Inclusión Educativa CEA",
  description:
    "Plataforma de estrategias psicopedagógicas y ayudas físicas para docentes de nivel inicial que trabajan con alumnos con Condición del Espectro Autista.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="bg-white border-b border-card-border shadow-sm">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <LogoCompleto size={32} showText={true} compact={true} />
            </Link>
            <div className="flex items-center gap-4 text-sm font-medium">
              <MenuNavegacion />
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-card-border py-6 px-4">
          <div className="max-w-6xl mx-auto">
            <p className="text-sm text-gray-500 text-center mb-3">
              DiversaMente &copy; {new Date().getFullYear()} &mdash; Herramientas
              para la Inclusión Educativa en Nivel Inicial
            </p>
            <p className="text-xs text-gray-400 text-center leading-relaxed">
              Los símbolos pictográficos utilizados son propiedad del Gobierno
              de Aragón y han sido creados por Sergio Palao para{" "}
              <a
                href="https://arasaac.org"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-600"
              >
                ARASAAC
              </a>{" "}
              que los distribuye bajo licencia{" "}
              <a
                href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-600"
              >
                Creative Commons BY-NC-SA 4.0
              </a>
              .
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
