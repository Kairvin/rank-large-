import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rank Large — Websites, Web Apps, Automations & SEO",
  description:
    "Rank Large designs responsive websites and web apps, connects practical business automations, and builds clear SEO foundations. Book a free 30-minute intro call.",
  openGraph: {
    type: "website",
    siteName: "Rank Large",
    title: "Rank Large — Websites, Web Apps, Automations & SEO",
    description:
      "Websites, web apps, business automations, and SEO foundations built to work together. Plain-English scope and a free 30-minute intro call.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rank Large — Websites, Web Apps, Automations & SEO",
    description:
      "Websites, web apps, business automations, and SEO foundations built to work together.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f7f8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          type="image/svg+xml"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%2307080b'/%3E%3Cpath d='M7 16h14m0 0-5-5m5 5-5 5' fill='none' stroke='%23ffffff' stroke-width='2.5' stroke-linecap='square'/%3E%3C/svg%3E"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Rank Large",
              description:
                "Creative and systems agency providing websites and web apps, business automations, and SEO foundations.",
              serviceType: [
                "Websites and Web Apps",
                "Business Automations",
                "Search Engine Optimization",
              ],
            }),
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link sr-only">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
