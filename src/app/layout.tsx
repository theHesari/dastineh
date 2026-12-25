import type { Metadata } from "next";
// Self-hosted fonts (TECHNICAL-SPEC §3.3): bundled from npm, font-display: swap.
import "@fontsource-variable/vazirmatn";
import "@fontsource/noto-nastaliq-urdu/600.css";
import "@/tokens/tokens.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "دستینه",
  description: "کار دست، با امضای سازنده‌اش",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
