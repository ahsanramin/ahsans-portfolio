import type { Metadata, Viewport } from "next";

export const viewport: Viewport = { themeColor: "#04101f", width: "device-width", initialScale: 1 };
import "./globals.css";
import { getSettings } from "@/lib/api";
import { Footer, Navbar } from "@/components/ui";

export const dynamic = "force-dynamic";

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
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: { title: `${settings.name} — ${settings.headline}`, description: settings.tagline, images: ["/profile.jpg"] },
    twitter: { card: "summary_large_image", title: `${settings.name} — ${settings.headline}`, description: settings.tagline, images: ["/profile.jpg"] },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
