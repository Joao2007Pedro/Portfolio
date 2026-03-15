import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "João Pedro — Desenvolvedor Java | Back-end",
  description:
    "Portfólio pessoal de João Pedro, desenvolvedor Java em formação, apaixonado por back-end e tecnologia.",
  keywords: ["Java", "Spring Boot", "desenvolvedor", "back-end", "portfólio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} bg-bg text-white antialiased noise-overlay`}
      >
        {children}
      </body>
    </html>
  );
}
