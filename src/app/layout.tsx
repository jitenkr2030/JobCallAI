import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/components/auth-provider";
import { Navigation } from "@/components/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JobCall AI - AI-Powered Interview Platform",
  description: "Transform your hiring process with AI-powered voice interviews. Practice interviews, get AI feedback, and land your dream job.",
  keywords: ["AI Interview", "JobCall AI", "Voice Interview", "Career Development", "Interview Practice"],
  authors: [{ name: "JobCall AI Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "JobCall AI - AI-Powered Interview Platform",
    description: "Transform your hiring process with AI-powered voice interviews",
    url: "https://jobcall-ai.com",
    siteName: "JobCall AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JobCall AI - AI-Powered Interview Platform",
    description: "Transform your hiring process with AI-powered voice interviews",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          <Navigation />
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
