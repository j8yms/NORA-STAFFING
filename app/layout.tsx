import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

import { EnquiryProvider } from "@/components/providers/enquiry-provider";
import { GoldCursor } from "@/components/providers/gold-cursor";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const title = "NORA ? Private Domestic Staffing in Kenya & Across Africa";
const description =
  "NORA is a Kenya-based private domestic staffing agency serving households across Kenya and Africa with rigorously vetted nannies, housegirls (domestic assistants) and caregivers. Curated shortlists in 48?72 hours, discreet service and a 90-day placement guarantee.";

export const metadata: Metadata = {
  metadataBase: new URL("https://norastaffing.com"),
  title: {
    default: title,
    template: "%s — NORA",
  },
  description,
  applicationName: "NORA Domestic Staffing",
  keywords: [
    "domestic staffing agency Kenya",
    "nanny agency Kenya",
    "housegirl agency Kenya",
    "caregiver agency Kenya",
    "domestic assistant Kenya",
    "African domestic staffing",
    "household staff Nairobi",
    "private domestic staffing Africa",
  ],
  authors: [{ name: "NORA Domestic Staffing Agency" }],
  creator: "NORA Domestic Staffing Agency",
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "/",
    siteName: "NORA Domestic Staffing",
    title,
    description,
    images: [
      {
        url: "/brand/nora-office.jpg",
        width: 1200,
        height: 1200,
        alt: "NORA domestic staffing office in Nairobi, Kenya ? a calm and welcoming consultation space",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/brand/nora-office.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#041A12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-svh bg-obsidian font-sans font-light text-ivory antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[300] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-obsidian"
        >
          Skip to content
        </a>

        <SmoothScrollProvider>
          <MotionProvider>
            <EnquiryProvider>
              <GoldCursor />
              <div className="grain-overlay" aria-hidden="true" />
              {children}
            </EnquiryProvider>
          </MotionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

