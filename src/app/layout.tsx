import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Immopilot - Real Estate CRM Platform",
  description: "AI-powered real estate CRM platform for lead management, chatbots, websites, funnels, courses, audits, and AI calls. Streamline your real estate business with intelligent automation.",
  keywords: ["Real Estate", "CRM", "AI", "Chatbots", "Lead Management", "Property Management", "France", "Immobilier"],
  authors: [{ name: "Immopilot Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Immopilot - Real Estate CRM Platform",
    description: "AI-powered real estate CRM for modern agencies",
    url: "https://immopilot.fr",
    siteName: "Immopilot",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Immopilot - Real Estate CRM Platform",
    description: "AI-powered real estate CRM for modern agencies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
