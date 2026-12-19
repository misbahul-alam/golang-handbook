import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import { Inter } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { appDescription, appName, siteUrl } from "@/lib/shared";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${appName} — Learn Go programming`,
    template: `%s | ${appName}`,
  },
  description: appDescription,
  applicationName: appName,
  keywords: [
    "Go",
    "Golang",
    "Go programming language",
    "Go tutorial",
    "Go standard library",
    "Go concurrency",
    "Go best practices",
  ],
  authors: [{ name: "Golang Handbook contributors" }],
  openGraph: {
    type: "website",
    siteName: appName,
    title: `${appName} — Learn Go programming`,
    description: appDescription,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${appName} — Learn Go programming`,
    description: appDescription,
  },
  alternates: {
    canonical: "/",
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
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
