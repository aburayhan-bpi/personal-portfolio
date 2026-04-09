import { DashboardLanguageProvider } from "@/context/dashboard-language-context";
import { WEBSITE_DETAILS } from "@/lib/constants";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: WEBSITE_DETAILS.SITE_ONLY_NAME,
  description: `${WEBSITE_DETAILS.SITE_ONLY_NAME} - ${WEBSITE_DETAILS.SITE_DASHBOARD_SUBTITLE}`,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} antialiased`}
        suppressHydrationWarning
      >
        <DashboardLanguageProvider>
          <Toaster richColors />

          <main className="min-h-screen">{children}</main>
        </DashboardLanguageProvider>
      </body>
    </html>
  );
}
