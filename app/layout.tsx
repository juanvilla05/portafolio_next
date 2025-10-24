// app/layout.tsx
import "./globals.css";
import Header from "@/components/header";

export const metadata = {
  title: "Mi Proyecto Next.js",
  description: "Estructura base con layout y Header/Nav común",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        {/* Header/Nav común */}
        <Header />

        {/* Contenido de cada página */}
        <main>{children}</main>
      </body>
    </html>
  );
}