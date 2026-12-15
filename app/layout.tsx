import type { Metadata, Viewport } from "next";
import { Outfit, Yatra_One } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE, ORG_SCHEMA, SITE_URL } from "@/lib/seo";
import "./inner.css";
import "./pages.css";
import { SoundProvider } from "@/components/SoundProvider";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Tiger from "@/components/Tiger";
import GlobalFx from "@/components/GlobalFx";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const yatra = Yatra_One({ weight: "400", subsets: ["latin", "devanagari"], variable: "--font-yatra", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "SNAD Media | Digital Marketing & Branding Agency in Vadodara", template: "%s | SNAD Media" },
  description: "SNAD Media is a creative, media and technology agency in Alkapuri, Vadodara. Branding, social media, ads, websites and print for 500+ brands.",
  applicationName: "SNAD Media",
  keywords: ["digital marketing agency in Vadodara", "branding agency Vadodara", "website development Vadodara", "social media marketing Vadodara", "performance marketing agency", "SNAD Media"],
  authors: [{ name: "SNAD Media", url: SITE_URL }],
  creator: "SNAD Media",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", siteName: "SNAD Media", locale: "en_IN", images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#FFF4DC",
  width: "device-width",
  initialScale: 1,
};

/* Runs before paint: the splash plays once per session, only when the visit starts on the homepage,
 * and never for reduced motion. */
const splashScript = `try{var s=sessionStorage,k='snad-splash';if(location.pathname!=='/')s.setItem(k,'1');if(s.getItem(k)||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-splash')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${yatra.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
        <JsonLd data={ORG_SCHEMA} />
      </head>
      <body>
        <SoundProvider>
          <div data-root="" className="root" id="top">
            <Nav />
            {children}
            <Footer />
            <Tiger />
            <GlobalFx />
          </div>
        </SoundProvider>
      </body>
    </html>
  );
}
