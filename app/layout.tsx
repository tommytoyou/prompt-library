import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aipromptlibrary.us";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | PromptLibrary",
    default: "PromptLibrary — AI Prompts for Solopreneurs & Small Business",
  },
  description:
    "A library of ready-to-use AI prompts for marketing, sales, content creation, and business operations. Built for solopreneurs and small business owners.",
  openGraph: {
    type: "website",
    siteName: "PromptLibrary",
    title: "PromptLibrary — AI Prompts for Solopreneurs & Small Business",
    description:
      "Copy-and-customize AI prompts for marketing, sales, content, and operations. No account required.",
    url: "/",
    images: [
      {
        url: "/og-banner.png",
        width: 523,
        height: 250,
        alt: "One prompt library. Five powerful AIs.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptLibrary — AI Prompts for Solopreneurs",
    description:
      "Ready-to-use AI prompts for your business. Marketing, sales, content, ops and more.",
    images: ["/og-banner.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3JEY3F2MQM"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3JEY3F2MQM');
          `}
        </Script>
        <Script
          id="gtm"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-T5VNQSWL');
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background text-text`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T5VNQSWL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
