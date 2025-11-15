export const prerender = true;

export async function getStaticPaths() {
  return [
    { params: { title: "AHE Blog", description: "Fast light SEO first blog" } }
  ];
}

export async function GET({ params }) {
  const title = params.title || "AHE Blog";
  const description = params.description || "Fast, light, SEO‑first blog";

  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)" />
      <text x="50%" y="45%" text-anchor="middle" font-size="64" fill="white" font-family="Inter, sans-serif" font-weight="700">
        ${title}
      </text>
      <text x="50%" y="60%" text-anchor="middle" font-size="32" fill="rgba(255,255,255,0.8)" font-family="Inter, sans-serif">
        ${description}
      </text>
    </svg>
  `.trim();

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable"
    }
  });
}