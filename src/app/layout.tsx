import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa 🎅 | Correo Oficial del Polo Norte",
  description:
    "Envía tu carta directamente al taller de Santa Claus en el Polo Norte y recibe una postal oficial de respuesta.",
  keywords: ["Santa Claus", "Navidad", "Polo Norte", "Carta a Santa", "Correo Postal"],
  openGraph: {
    title: "La Correspondencia de Santa 🎅",
    description: "Envía tu carta al Polo Norte y recibe una postal festiva personalizada de Santa Claus.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased selection:bg-festive-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
