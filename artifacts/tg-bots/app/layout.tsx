import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Лучшие Telegram Боты 2026",
  description: "Каталог лучших и полезных ботов для Telegram",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <body>{children}</body>
    </html>
  );
}
