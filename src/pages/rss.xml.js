import { getCollection } from "astro:content";

export const prerender = true;

export async function GET() {
  const site = import.meta.env.SITE || "https://example.com";
  const posts = (await getCollection("posts")).filter(p => !p.data.draft).sort((a,b) => +b.data.date - +a.data.date);
  const items = posts.map((p) => `
    <item>
      <title>${escapeXml(p.data.title)}</title>
      <link>${site}/posts/${p.data.slug ?? p.slug}/</link>
      <guid>${site}/posts/${p.data.slug ?? p.slug}/</guid>
      <pubDate>${new Date(p.data.date).toUTCString()}</pubDate>
      ${p.data.description ? `<description>${escapeXml(p.data.description)}</description>` : ""}
    </item>
  `).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>AHE Blog</title>
      <link>${site}</link>
      <description>Fast, light, SEO‑first blog</description>
      ${items}
    </channel>
  </rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml" } });
}

function escapeXml(str) {
  return String(str).replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]);
}