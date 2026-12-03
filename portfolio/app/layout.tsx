import type { Metadata } from "next";
import { Geist_Mono, Inter, Syne } from "next/font/google";

import { PortfolioAssistant } from "@/components/assistant/PortfolioAssistant";
import { AppBackground } from "@/components/layout/AppBackground";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { PageFadeIn } from "@/components/shared/PageFadeIn";
import { ThemeBootstrapScript } from "@/components/theme/ThemeBootstrapScript";
import { getPortfolioContactLink } from "@/content/contact";
import "./globals.css";
import { DEFAULT_THEME } from "@/lib/theme";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getPortfolioContactLink().href;
const siteTitle =
  "Linga Raj M — Senior Technical Writer | AI Documentation";
const siteDescription =
  "Clear Docs. Better Products. Portfolio of Linga Raj M — Senior Technical Writer | AI Documentation building API docs, Docs-as-Code workflows, and SaaS knowledge bases.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Linga Raj M — Senior Technical Writer | AI Documentation",
  },
  description: siteDescription,
  keywords: [
    "Linga Raj M",
    "Senior Technical Writer",
    "AI Documentation",
    "API Documentation",
    "Docs-as-Code",
    "SaaS Documentation",
    "OpenAPI",
    "Hugo",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Linga Raj M — Senior Technical Writer | AI Documentation",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/favicon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${DEFAULT_THEME} ${inter.variable} ${syne.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeBootstrapScript />
        <AppBackground />
        <div className="app-shell">
          <PageFadeIn>{children}</PageFadeIn>
          <MobileBottomNav />
          <PortfolioAssistant />
        </div>
      </body>
    </html>
  );
}
