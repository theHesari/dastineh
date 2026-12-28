import type { Metadata } from "next";
import { DirectionProvider } from "@/components/ui/direction";
import { TooltipProvider } from "@/components/ui/tooltip";
import { copy } from "@/copy";
import { Providers } from "@/features/app/Providers";
// Self-hosted fonts (TECHNICAL-SPEC §3.3): bundled from npm, font-display: swap.
import "@fontsource-variable/vazirmatn";
import "@fontsource/noto-nastaliq-urdu/600.css";
import "@/tokens/tokens.css";
import "@/tokens/digits.css";
import "./globals.css";
import "./controls.css";

export const metadata: Metadata = {
  title: copy.common.name,
  description: copy.common.brandLine,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        {/* Radix parts (shadcn/ui) read the reading direction from here; one tooltip provider for the app. */}
        <DirectionProvider dir="rtl">
          <TooltipProvider>
            <Providers>{children}</Providers>
          </TooltipProvider>
        </DirectionProvider>
      </body>
    </html>
  );
}
