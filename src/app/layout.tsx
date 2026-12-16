import type { Metadata, Viewport } from "next";
import "@fontsource-variable/estedad";
import "./globals.css";
import { SiteProvider } from "@/components/site-provider";

export const metadata: Metadata = {
  title: "NUBIO | آژانس هوش مصنوعی برای کسب و کار و کریتورها",
  description:
    "اتوماسیون، تولید محتوا، سوشال منیجر، مینی‌اپ تلگرامی و ایجنت‌های اختصاصی — سرویس‌های AI برای کریتورها و کسب و کارها.",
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
