import type { Metadata, Viewport } from "next";

export const viewport: Viewport = { themeColor: "#23040f", width: "device-width", initialScale: 1 };
import "./globals.css";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], display: "swap", variable: "--font-sora", weight: ["600","700","800"] });
const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jbmono", weight: ["600","700"] });
import { getSettings } from "@/lib/api";
import { Footer, Navbar } from "@/components/ui";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(base),
    title: `${settings.name} — ${settings.headline}`,
    description: settings.tagline,
    applicationName: "Ahsan.dev",
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.svg?v=4", type: "image/svg+xml" },
        { url: "/favicon.ico?v=4", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
        { url: "/favicon-32.png?v=4", sizes: "32x32", type: "image/png" },
        { url: "/icon-192.png?v=4", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png?v=4", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico?v=4",
      apple: [{ url: "/apple-touch-icon.png?v=4", sizes: "180x180", type: "image/png" }],
    },
    openGraph: { title: `${settings.name} — ${settings.headline}`, description: settings.tagline, images: ["/profile.jpg"] },
    twitter: { card: "summary_large_image", title: `${settings.name} — ${settings.headline}`, description: settings.tagline, images: ["/profile.jpg"] },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${sora.variable} ${mono.variable}`}>
      <body>
        <div className="welcome-loader" aria-hidden="true">
          <div className="welcome-loader-inner">
            <p className="welcome-loader-line">Welcome to</p>
            <p className="welcome-loader-name">Ahsan&apos;s Portfolio</p>
            <div className="welcome-loader-track"><span className="welcome-loader-bar" /></div>
          </div>
        </div>
        <Navbar settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
