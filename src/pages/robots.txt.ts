import profile from "../data/profile.json";

export function GET({ site }: { site?: URL }) {
  const origin = (site ? site.toString() : profile.site.domain).replace(/\/$/, "");
  const body = `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
