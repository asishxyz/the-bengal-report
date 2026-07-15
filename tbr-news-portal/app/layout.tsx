import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "The Bengal Report (TBR) — Truth. Perspective. Impact.",
    template: "%s | The Bengal Report",
  },
  description:
    "The Bengal Report delivers fast, trustworthy and in-depth news coverage across national, international, politics, business, technology, sports and more.",
  openGraph: {
    type: "website",
    siteName: "The Bengal Report",
    title: "The Bengal Report (TBR)",
    description: "Truth. Perspective. Impact.",
  },
  twitter: {
    card: "summary_large_image",
  },
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
