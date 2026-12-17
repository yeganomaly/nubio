import type { Metadata, Viewport } from "next";
import "@fontsource-variable/estedad";
import "./globals.css";
import { SiteProvider } from "@/components/site-provider";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = "https://yeganomaly.github.io/nubio/";

const title = "NUBIO | آژانس هوش مصنوعی برای اتوماسیون کسب‌وکار و ایجنت هوشمند";
const description =
  "آژانس هوش مصنوعی NUBIO: اتوماسیون کسب‌وکار، ایجنت پاسخگوی دایرکت و واتساپ، مینی‌اپ فروش تلگرامی، تولید محتوا با AI و ایجنت‌های تخصصی مثل ایجنت حقوقی — برای کسب‌وکارها و کریتورها.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yeganomaly.github.io"),
  title,
  description,
  applicationName: "NUBIO",
  authors: [{ name: "NUBIO", url: siteUrl }],
  creator: "NUBIO",
  publisher: "NUBIO",
  keywords: [
    "آژانس هوش مصنوعی",
    "اتوماسیون کسب‌وکار",
    "ایجنت هوشمند",
    "ایجنت پاسخگوی دایرکت",
    "پاسخگویی خودکار مشتری",
    "مینی‌اپ تلگرامی",
    "فروش خودکار اینستاگرام",
    "تولید محتوا با هوش مصنوعی",
    "ایجنت حقوقی",
    "چت‌بات فارسی",
    "NUBIO",
  ],
  alternates: {
    canonical: `${base}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "NUBIO",
    url: `${base}/`,
    title,
    description,
    images: [
      {
        url: `${base}/og.png`,
        width: 1200,
        height: 630,
        alt: "NUBIO — آژانس هوش مصنوعی؛ کارهای تکراریت رو بسپار، با AI جلوتر برو.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${base}/og.png`],
  },
};

export const viewport: Viewport = {
  themeColor: "#5b42ae",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className="h-full">
      <body className="min-h-full">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}