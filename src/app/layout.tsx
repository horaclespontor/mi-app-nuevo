import type { Metadata } from "next";
import "./globals.css";
import { HORACLES_CONFIG } from "@/config/horacles";
import { AnimatedBackground } from "@/components/animated-background";

export const metadata: Metadata = {
  title: HORACLES_CONFIG.nombre + " — " + HORACLES_CONFIG.titulo,
  description: HORACLES_CONFIG.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased">
        <AnimatedBackground />
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
