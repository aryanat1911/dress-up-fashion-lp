import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import FeedbackWidget from "@/components/FeedbackWidget";
import TrackerDataProvider from "@/components/TrackerDataProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://prs-tracker.vercel.app"),
  title: "PR Tracker | Turn GitHub PR History Into Shareable Proof of Work",
  description:
    "Sync your authored GitHub pull requests once, review the full story in dashboards and insights, and share snapshot cards that match the real data.",
  openGraph: {
    title: "PR Tracker | Turn GitHub PR History Into Shareable Proof of Work",
    description:
      "Sync your authored GitHub pull requests once, review the full story in dashboards and insights, and share snapshot cards that match the real data.",
    url: "https://prs-tracker.vercel.app",
    siteName: "PR Tracker",
    images: ["/opengraph-image"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PR Tracker | Turn GitHub PR History Into Shareable Proof of Work",
    description:
      "Sync your authored GitHub pull requests once, review the full story in dashboards and insights, and share snapshot cards that match the real data.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" rel="stylesheet" crossOrigin="anonymous" />
      </head>
      <body className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-text-main font-display min-h-screen" suppressHydrationWarning>
        <Script
          id="pixby-web-analytics"
          strategy="afterInteractive"
          src="https://cdn.jsdelivr.net/npm/@pixby-analytics/analytics-sdk/dist/web.global.js"
          data-project-key="pk_250c8fcc0531f7eb41ed9693a8f07a00"
          data-api-url="https://pixby-analytics.onrender.com"
        />
        <AuthProvider>
          <TrackerDataProvider>{children}</TrackerDataProvider>
          <FeedbackWidget />
        </AuthProvider>
      </body>
    </html>
  );
}
