import type { Metadata, Viewport } from "next";
import { El_Messiri, IBM_Plex_Sans_Arabic, Instrument_Serif, Manrope } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Animations } from "@/components/Animations";
import { SITE } from "@/lib/config";
import "./globals.css";

// English: refined serif for headlines, clean geometric sans for reading.
const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });

// Arabic: elegant display face for headlines, highly legible UI sans for body text.
const arabicDisplay = El_Messiri({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-arabic-display",
  display: "swap",
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const tagline = locale === "ar" ? SITE.tagline.ar : SITE.tagline.en;
  return {
    title: { default: `${SITE.name} — ${tagline}`, template: `%s · ${SITE.name}` },
    description: tagline,
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0a09" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${arabic.variable} ${arabicDisplay.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh antialiased">
        <NextIntlClientProvider>
          <ThemeProvider>
            {children}
            <Animations />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
