import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import { Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { appDescription, appName, siteUrl } from "@/lib/shared";
import { serializeJsonLd, siteJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
});

const homeImage = new URL("/og/home", siteUrl).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Learn Go with ${appName}`,
    template: `%s | ${appName}`,
  },
  description: appDescription,
  applicationName: appName,
  category: "Programming",
  keywords: [
    "Go",
    "Golang",
    "Go programming language",
    "Go tutorial",
    "Go standard library",
    "Go concurrency",
    "Go best practices",
  ],
  authors: [{ name: `${appName} contributors` }],
  creator: `${appName} contributors`,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: appName,
    title: `Learn Go with ${appName}`,
    description: appDescription,
    url: siteUrl,
    images: [
      {
        url: homeImage,
        width: 1200,
        height: 630,
        alt: appDescription,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Learn Go with ${appName}`,
    description: appDescription,
    images: [homeImage],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd()) }}
        />
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
