import type { Metadata } from "next";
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
    openGraph: { title: `${settings.name} — ${settings.headline}`, description: settings.tagline, images: [settings.photo] },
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
