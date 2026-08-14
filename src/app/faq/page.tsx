import React from 'react';
import { Metadata, Viewport } from "next";
import FaqClient from "@/components/FaqClient";

export const metadata: Metadata = {
  title: "FAQ | Yogamruth",
  description: "Frequently asked questions about my work, availability, and technical background.",
  applicationName: "Yogamruth Reddy Portfolio",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "faq page", "Yogamruth Reddy faq", "Guggilla Yogamruth Reddy faq", 
    "Software Engineer faq", "Cybersecurity faq", "IoT faq", "Blockchain faq",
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
    canonical: "https://yogamruthreddy.vercel.app/faq",
    languages: {
      "en-US": "https://yogamruthreddy.vercel.app/faq",
      "en-IN": "https://yogamruthreddy.vercel.app/faq",
    },
  },
  openGraph: {
    title: "FAQ | Yogamruth",
    description: "Frequently asked questions about my work, availability, and technical background.",
    url: "https://yogamruthreddy.vercel.app/faq",
    siteName: "Yogamruth Reddy Engineering Portfolio",
    images: [
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 1200,
        height: 630,
        alt: "FAQ | Yogamruth - Yogamruth Reddy",
      },
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 800,
        height: 600,
        alt: "FAQ | Yogamruth Alternate - Yogamruth Reddy",
      }
    ],
    locale: "en_IN",
    type: "website",
    emails: ["yogamruthreddy@gmail.com"],
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ | Yogamruth",
    description: "Frequently asked questions about my work, availability, and technical background.",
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

export default function Faq() {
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
              "@id": "https://yogamruthreddy.vercel.app/faq/#webpage",
              "url": "https://yogamruthreddy.vercel.app/faq",
              "name": "Faq | Yogamruth",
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
      <FaqClient />
    </>
  );
}
