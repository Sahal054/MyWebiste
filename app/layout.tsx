import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/App";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://sahalm.page";
const socialTitle = "Sahal M | Interactive OS Portfolio";
const socialDescription = "Explore Sahal M’s interactive desktop portfolio, with projects, a résumé, and certifications.";
const socialImage = {
  url: `${siteUrl}/social-preview.png`,
  width: 1200,
  height: 630,
  alt: "Sahal M’s interactive OS portfolio in a retro desktop window",
};

export const metadata: Metadata = {
  title: socialTitle,
  description: "Explore the interactive OS-themed portfolio of Sahal M, a Full Stack Web Developer and B.Tech Computer Science graduate building unique digital experiences. ",
  keywords: [
    "Sahal", 
    "Sahal M", 
    "Sahal Muhammed", 
    "OS Portfolio", 
    "Web Developer", 
    "Frontend Developer", 
    "Thiruvananthapuram",
    "Fullstack Developer",
  ],
  authors: [{ name: "Sahal M" }],
  openGraph: {
    title: socialTitle,
    description: socialDescription,
    url: siteUrl,
    siteName: "Sahal's OS Portfolio",
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
