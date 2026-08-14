import React from 'react';
import { Metadata, Viewport } from "next";
import AwardsClient from "@/components/AwardsClient";

export const metadata: Metadata = {
  title: "Awards | Yogamruth",
  description: "Awards, hackathon wins, and recognitions earned by Yogamruth Reddy in software engineering and technology.",
  applicationName: "Yogamruth Reddy Portfolio",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "awards page", "Yogamruth Reddy awards", "Guggilla Yogamruth Reddy awards", 
    "Software Engineer awards", "Cybersecurity awards", "IoT awards", "Blockchain awards",
    "Woxsen University", "Yogamruth", "Tech Portfolio", "Engineering"
  ],
  authors: [{ name: "Guggilla Yogamruth Reddy", url: "https://yogamruthreddy.vercel.app" }],
  creator: "Guggilla Yogamruth Reddy",
  publisher: "Yogamruth",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://yogamruthreddy.vercel.app/awards",
    languages: {
      "en-US": "https://yogamruthreddy.vercel.app/awards",
      "en-IN": "https://yogamruthreddy.vercel.app/awards",
    },
  },
  openGraph: {
    title: "Awards | Yogamruth",
    description: "Awards, hackathon wins, and recognitions earned by Yogamruth Reddy in software engineering and technology.",
    url: "https://yogamruthreddy.vercel.app/awards",
    siteName: "Yogamruth Reddy Engineering Portfolio",
    images: [
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 1200,
        height: 630,
        alt: "Awards | Yogamruth - Yogamruth Reddy",
      },
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 800,
        height: 600,
        alt: "Awards | Yogamruth Alternate - Yogamruth Reddy",
      }
    ],
    locale: "en_IN",
    type: "website",
    emails: ["yogamruthreddy@gmail.com"],
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: "Awards | Yogamruth",
    description: "Awards, hackathon wins, and recognitions earned by Yogamruth Reddy in software engineering and technology.",
    siteId: "1467726470533754880",
    creator: "@YogamruthReddy",
    creatorId: "1467726470533754880",
    images: ["https://yogamruthreddy.vercel.app/icon.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.jpeg",
    shortcut: "/icon.jpeg",
    apple: "/icon.jpeg",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/icon.jpeg",
    },
  },
  manifest: "/manifest.json",
  category: "technology",
  archives: ["https://yogamruthreddy.vercel.app/archives"],
  assets: ["https://yogamruthreddy.vercel.app/assets"],
  bookmarks: ["https://yogamruthreddy.vercel.app/bookmarks"],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" }
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "light dark",
};

export default function Awards() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(
        {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": "https://yogamruthreddy.vercel.app/#person",
              "name": "Guggilla Yogamruth Reddy",
              "url": "https://yogamruthreddy.vercel.app/",
              "image": "https://yogamruthreddy.vercel.app/icon.jpeg",
              "sameAs": [
                "https://github.com/YogamruthReddy",
                "https://www.linkedin.com/in/yogamruth-reddy/"
              ],
              "jobTitle": "Software Engineer & Security Researcher",
              "worksFor": {
                "@type": "Organization",
                "name": "Yogamruth"
              },
              "alumniOf": {
                "@type": "CollegeOrUniversity",
                "name": "Woxsen University"
              }
            },
            {
              "@type": "WebSite",
              "@id": "https://yogamruthreddy.vercel.app/#website",
              "url": "https://yogamruthreddy.vercel.app/",
              "name": "Yogamruth Reddy Portfolio",
              "description": "Software Engineering, Cybersecurity, IoT & Blockchain Portfolio",
              "publisher": {
                "@id": "https://yogamruthreddy.vercel.app/#person"
              },
              "inLanguage": "en-US"
            },
            {
              "@type": "WebPage",
              "@id": "https://yogamruthreddy.vercel.app/awards/#webpage",
              "url": "https://yogamruthreddy.vercel.app/awards",
              "name": "Awards | Yogamruth",
              "isPartOf": {
                "@id": "https://yogamruthreddy.vercel.app/#website"
              },
              "about": {
                "@id": "https://yogamruthreddy.vercel.app/#person"
              }
            }
          ]
        }
) }}
      />
      <AwardsClient />
    </>
  );
}
