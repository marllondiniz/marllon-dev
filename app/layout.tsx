import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ConditionalHeader from "./components/ConditionalHeader";
import ConditionalSiteFooter from "./components/ConditionalSiteFooter";
import MainPadding from "./components/MainPadding";
import CookieConsentOnlyHome from "./components/CookieConsentOnlyHome";
import ChatbaseWidgetOnlyHome from "./components/ChatbaseWidgetOnlyHome";
import BodyOverlayControl from "./components/BodyOverlayControl";
import { Analytics } from "@vercel/analytics/next";
import { SITE_HOST, SITE_NAME, SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const siteUrl = SITE_URL;
const siteName = SITE_NAME;
const defaultSiteTitle = `${SITE_HOST} — Tráfego pago | Sites que convertem | Dashboards`;
const siteDescription =
  "No zinid.tech, desde 2022: tráfego pago, sites que convertem e dashboards para decidir. Início de um futuro próspero. Espírito Santo, Brasil.";
const keywords = [
  "gestão de tráfego",
  "tráfego pago",
  "site em 72h",
  "landing page",
  "dashboards",
  "métricas",
  "conversão",
  "Meta Ads",
  "desenvolvimento web",
  "Espírito Santo",
  "Brasil",
  SITE_HOST,
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultSiteTitle,
    template: `%s | ${SITE_HOST}`,
  },
  description: siteDescription,
  keywords: keywords,
  authors: [{ name: SITE_HOST, url: siteUrl }],
  creator: SITE_HOST,
  publisher: SITE_HOST,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: siteName,
    title: defaultSiteTitle,
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: `${SITE_HOST} — tráfego pago, sites e dashboards`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultSiteTitle,
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
    creator: "@marllondiniz",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    // Adicione seus códigos de verificação aqui quando configurar
    google: "seu-codigo-google-search-console",
    // yandex: "seu-codigo-yandex",
    // bing: "seu-codigo-bing",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD structured data para SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_HOST,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/favicon.png`,
    description:
      "No zinid.tech, desde 2022: tráfego pago, sites que convertem e dashboards para acompanhar resultado.",
    address: {
      "@type": "PostalAddress",
      addressRegion: "ES",
      addressCountry: "BR",
      addressLocality: "Espírito Santo",
    },
    email: "marllonzinid@gmail.com",
    sameAs: [
      "https://www.linkedin.com/in/marllon-diniz",
      "https://github.com/marllondiniz", // Adicione se tiver
    ],
    knowsAbout: [
      "Gestão de tráfego",
      "Tráfego pago",
      "Sites que convertem",
      "Landing pages",
      "Dashboards",
      "Métricas e KPIs",
      "Web Development",
    ],
  };

  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${inter.className} antialiased`}>
        <BodyOverlayControl />
        <ConditionalHeader />
        <MainPadding>{children}</MainPadding>
        <ConditionalSiteFooter />
        <CookieConsentOnlyHome />
        <ChatbaseWidgetOnlyHome />
        <Analytics />
      </body>
    </html>
  );
}
