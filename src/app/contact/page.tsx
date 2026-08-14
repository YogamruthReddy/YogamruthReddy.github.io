import React from 'react';
import { Metadata, Viewport } from "next";
import ContactFormClient from '@/components/ContactFormClient';

export const metadata: Metadata = {
  title: "Contact | Yogamruth",
  description: "Get in touch with Yogamruth Reddy for software engineering roles, collaborations, or technical projects.",
  applicationName: "Yogamruth Reddy Portfolio",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "contact page", "Yogamruth Reddy contact", "Guggilla Yogamruth Reddy contact", 
    "Software Engineer contact", "Cybersecurity contact", "IoT contact", "Blockchain contact",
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
    canonical: "https://yogamruthreddy.vercel.app/contact",
    languages: {
      "en-US": "https://yogamruthreddy.vercel.app/contact",
      "en-IN": "https://yogamruthreddy.vercel.app/contact",
    },
  },
  openGraph: {
    title: "Contact | Yogamruth",
    description: "Get in touch with Yogamruth Reddy for software engineering roles, collaborations, or technical projects.",
    url: "https://yogamruthreddy.vercel.app/contact",
    siteName: "Yogamruth Reddy Engineering Portfolio",
    images: [
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 1200,
        height: 630,
        alt: "Contact | Yogamruth - Yogamruth Reddy",
      },
      {
        url: "https://yogamruthreddy.vercel.app/icon.jpeg",
        width: 800,
        height: 600,
        alt: "Contact | Yogamruth Alternate - Yogamruth Reddy",
      }
    ],
    locale: "en_IN",
    type: "website",
    emails: ["yogamruthreddy@gmail.com"],
    countryName: "India",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Yogamruth",
    description: "Get in touch with Yogamruth Reddy for software engineering roles, collaborations, or technical projects.",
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


export default function Contact() {
  return (
    <main className="flex-grow pt-20 bg-gradient-to-b from-slate-50 to-white min-h-screen relative overflow-hidden">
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
              "@id": "https://yogamruthreddy.vercel.app/contact/#webpage",
              "url": "https://yogamruthreddy.vercel.app/contact",
              "name": "Contact | Yogamruth",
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
      <ContactFormClient />

    </main>
  );
}
