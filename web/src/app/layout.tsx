import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "NovaStream | Votre plateforme de streaming",
  description:
    "Découvrez NovaStream, la plateforme de streaming immersive pour séries, films et documentaires exclusifs.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "NovaStream",
    description:
      "Streaming nouvelle génération : séries exclusives, documentaires captivants et live channels.",
    url: "https://agentic-7836ab4b.vercel.app",
    siteName: "NovaStream",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaStream",
    description:
      "Profitez du meilleur du streaming avec NovaStream, disponible sur tous vos écrans.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
