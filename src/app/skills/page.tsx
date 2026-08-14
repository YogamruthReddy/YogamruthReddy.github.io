import React from 'react';
import { Metadata, Viewport } from "next";
import SkillsClient from "@/components/SkillsClient";

export const metadata: Metadata = {
  title: "Skills | Yogamruth",
  description: "A comprehensive list of technical skills, tools, and certifications in Full-Stack, IoT, and Cybersecurity by Yogamruth Reddy.",
  applicationName: "Yogamruth Reddy Portfolio",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "skills page", "Yogamruth Reddy skills", "Guggilla Yogamruth Reddy skills", 
    "Software Engineer skills", "Cybersecurity skills", "IoT skills", "Blockchain skills",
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
    canonical: "https://yogamruthreddy.vercel.app/skills",
    languages: {
      "en-US": "https://yogamruthreddy.vercel.app/skills",
      "en-IN": "https://yogamruthreddy.vercel.app/skills",
    },
  },
  openGraph: {
    title: "Skills | Yogamruth",
    description: "A comprehensive list of technical skills, tools, and certifications in Full-Stack, IoT, and Cybersecurity by Yogamruth Reddy.",
    url: "https://yogamruthreddy.vercel.app/skills",
    siteName: "Yogamruth Reddy Engineering Portfolio",
    images: [
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 1200,
        height: 630,
        alt: "Skills | Yogamruth - Yogamruth Reddy",
      },
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 800,
        height: 600,
        alt: "Skills | Yogamruth Alternate - Yogamruth Reddy",
      }
    ],
    locale: "en_IN",
    type: "website",
    emails: ["yogamruthreddy@gmail.com"],
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skills | Yogamruth",
    description: "A comprehensive list of technical skills, tools, and certifications in Full-Stack, IoT, and Cybersecurity by Yogamruth Reddy.",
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

export default function Skills() {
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
              "@id": "https://yogamruthreddy.vercel.app/skills/#webpage",
              "url": "https://yogamruthreddy.vercel.app/skills",
              "name": "Skills | Yogamruth",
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
      <SkillsClient />
    </>
  );
}
