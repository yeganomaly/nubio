import type { Metadata, Viewport } from "next";
import "@fontsource-variable/estedad";
import "./globals.css";
import { SiteProvider } from "@/components/site-provider";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const description =
  "اتوماسیون، تولید محتوا، سوشال منیجر، مینی‌اپ تلگرامی و ایجنت‌های اختصاصی — سرویس‌های AI برای کریتورها و کسب و کارها.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yeganomaly.github.io"),
  title: "NUBIO | آژانس هوش مصنوعی برای کسب و کار و کریتورها",
  description,
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "NUBIO",
    title: "NUBIO | آژانس هوش مصنوعی",
    description,
    images: [
      {
        url: `${base}/og.png`,
        width: 1200,
        height: 630,
        alt: "NUBIO — کارهای تکراریت رو بسپار، با AI جلوتر برو.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NUBIO | آژانس هوش مصنوعی",
    description,
    images: [`${base}/og.png`],
  },
};

export const viewport: Viewport = {
  themeColor: "#5a34d7",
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