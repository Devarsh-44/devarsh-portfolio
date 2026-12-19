import type { Metadata, Viewport } from "next";
import { Archivo, Dela_Gothic_One, Space_Mono, Unbounded } from "next/font/google";
import Script from "next/script";
import { InkTrail } from "@/components/flow/InkTrail";
import { PageTransition } from "@/components/transition/PageTransition";
import { seo, site } from "@/content";
import "./globals.css";

// Headings and taglines: wide geometric sans, a relative of the hero wordmark.
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
});

// Body text.
const archivo = Archivo({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
});

// Display face for the hero wordmark only.
const dela = Dela_Gothic_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dela",
  display: "swap",
});

// Labels and telemetry-style details.
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: seo.homeTitle,
  description: seo.homeDescription,
  // No canonical here on purpose: Next.js would hand it to every page. Each page sets its own.
  openGraph: {
    title: seo.homeTitle,
    description: seo.homeDescription,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [
      {
        url: "/images/og-banner.png",
        width: 1200,
        height: 630,
        alt: `${site.name} · ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.homeTitle,
    description: seo.homeDescription,
    images: ["/images/og-banner.png"],
  },
  // Only used if Search Console or Bing is verified with the HTML tag method.
  verification: {
    google: seo.verification.google || undefined,
    other: seo.verification.bing ? { "msvalidate.01": seo.verification.bing } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

// Runs before first paint so repeat visits and reduced-motion users never see
// the intro curtain flash.
const introGate = `try{var d=document.documentElement;if(sessionStorage.getItem("dk-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="skip"}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${archivo.variable} ${spaceMono.variable} ${dela.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="desk-ground antialiased" suppressHydrationWarning>
        <Script id="dk-intro-gate" strategy="beforeInteractive">
          {introGate}
        </Script>
        <InkTrail />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
