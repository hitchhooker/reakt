import { getAllPosts } from "../../../lib/blog"

export async function GET() {
  const posts = getAllPosts()
  const siteUrl = "https://rotko.net" // Replace with your actual domain

  const rssItems = posts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((post) => {
      const postUrl = `${siteUrl}/blog/${post.slug}`
      const pubDate = new Date(post.date).toUTCString()

      return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <description><![CDATA[${post.excerpt}]]></description>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <author>noreply@rotko.net (${post.author})</author>
      <category><![CDATA[${post.tags.join(", ")}]]></category>
    </item>`
    })
    .join("")

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Rotko Networks Blog</title>
    <description>Technical insights, infrastructure deep-dives, and engineering stories from the Rotko Networks team.</description>
    <link>${siteUrl}/blog</link>
    <atom:link href="${siteUrl}/api/rss" rel="self" type="application/rss+xml"/>
    <language>en-US</language>
    <managingEditor>noreply@rotko.net (Rotko Networks)</managingEditor>
    <webMaster>noreply@rotko.net (Rotko Networks)</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <generator>Rotko Networks Blog System</generator>
    <image>
      <url>${siteUrl}/images/rotko-logo.png</url>
      <title>Rotko Networks</title>
      <link>${siteUrl}</link>
    </image>
    ${rssItems}
  </channel>
</rss>`

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600", // Cache for 1 hour
    },
  })
}
