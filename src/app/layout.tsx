import type { Metadata } from "next";
import "./globals.css";
import "./layout.css";

export const metadata: Metadata = {
  title: "Rick & Morty",
  description: "Rick and Morty",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body><div className="MainContainer">
      <div className="TitleContainer">
        <h1>Rick and Morty</h1>
      </div>
      {children}
    </div></body>
    </html>
  );
}
