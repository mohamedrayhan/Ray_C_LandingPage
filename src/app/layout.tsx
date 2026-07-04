import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ray-C - Enterprise CRM for CCTV & Security Providers",
  description: "Ray-C is a modular, scalable enterprise CRM designed for security solution providers to manage lead pipelines, site surveys, GST proposals, project dispatches, and handovers.",
  keywords: ["CCTV CRM", "Security Solutions CRM", "Site Survey Checklists", "GST Proposal Builder", "Technician Dispatches", "Digital Handover Certificates"],
  authors: [{ name: "Ray-C Team" }],
  openGraph: {
    title: "Ray-C - Enterprise CRM for CCTV & Security Providers",
    description: "Ray-C is a modular, scalable enterprise CRM designed for security solution providers to manage lead pipelines, site surveys, GST proposals, project dispatches, and handovers.",
    url: "https://ray-c.hf.space",
    siteName: "Ray-C CRM",
    images: [
      {
        url: "https://ray-c.hf.space/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ray-C CRM Platform Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ray-C - Enterprise CRM for CCTV & Security Providers",
    description: "Enterprise CRM designed for CCTV dealers, technicians, and sales teams.",
    images: ["https://ray-c.hf.space/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Schema Markup
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Ray_C",
    "operatingSystem": "Windows, macOS, Linux",
    "applicationCategory": "ProductivityApplication",
    "description": "An intelligent AI-powered desktop assistant built for productivity and workflow automation.",
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD"
    }
  };

  return (
    <html lang="en" className="h-full">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased h-full`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
