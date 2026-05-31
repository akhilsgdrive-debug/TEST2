import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akhil Alladi | Senior Graphic Designer & Motion Artist",
  description: "Portfolio of Akhil Alladi, a Senior Graphic Designer, Branding Specialist, and Motion Graphics Artist with 4+ years of experience.",
  keywords: ["Graphic Designer", "Branding Specialist", "Motion Graphics", "Akhil Alladi", "Portfolio", "Visual Storytelling"],
  authors: [{ name: "Akhil Alladi" }],
  openGraph: {
    title: "Akhil Alladi | Senior Graphic Designer & Motion Artist",
    description: "Creative and technically skilled Graphic Designer specializing in branding and motion graphics.",
    type: "website",
    locale: "en_US",
    url: "https://akhilalladi.github.io/akhil-alladi-portfolio",
    siteName: "Akhil Alladi Portfolio",
  },
  alternates: {
    canonical: "https://akhilalladi.github.io/akhil-alladi-portfolio",
  },
  manifest: "/akhil-alladi-portfolio/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Akhil Alladi',
    jobTitle: 'Senior Graphic Designer',
    url: 'https://akhilalladi.github.io/akhil-alladi-portfolio',
    sameAs: [
      'https://www.linkedin.com/in/akhil-alladi',
      'https://www.behance.net/akhil_alladi'
    ],
    knowsAbout: [
      'Graphic Design',
      'Branding',
      'Motion Graphics',
      'Visual Storytelling',
      'Corporate Identity'
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
