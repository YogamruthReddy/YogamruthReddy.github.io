import { NextResponse } from 'next/server';

export async function GET() {
  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Yogamruth Reddy | Software Engineering &amp; Cybersecurity</title>
    <link>https://yogamruthreddy.vercel.app</link>
    <description>Engineering portfolio, blog, and projects by Guggilla Yogamruth Reddy (IoT, Blockchain, Cybersecurity).</description>
    <language>en-us</language>
    <managingEditor>yogamruthreddy@gmail.com (Guggilla Yogamruth Reddy)</managingEditor>
    <webMaster>yogamruthreddy@gmail.com (Guggilla Yogamruth Reddy)</webMaster>
    <copyright>Copyright ${new Date().getFullYear()}, Guggilla Yogamruth Reddy</copyright>
    <pubDate>${new Date().toUTCString()}</pubDate>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <category>Technology</category>
    <generator>Next.js RSS Feed Generator</generator>
    <atom:link href="https://yogamruthreddy.vercel.app/feed.xml" rel="self" type="application/rss+xml" />
    
    <item>
      <title>Welcome to the New Portfolio</title>
      <link>https://yogamruthreddy.vercel.app/portfolio</link>
      <description>Explore my latest work in IoT, full-stack systems, and cybersecurity.</description>
      <author>yogamruthreddy@gmail.com (Guggilla Yogamruth Reddy)</author>
      <pubDate>${new Date().toUTCString()}</pubDate>
      <guid isPermaLink="true">https://yogamruthreddy.vercel.app/portfolio</guid>
    </item>
  </channel>
</rss>`;

  return new NextResponse(rssFeed, {
    headers: {
      'Content-Type': 'text/xml',
      'Cache-Control': 's-maxage=86400, stale-while-revalidate',
    },
  });
}
