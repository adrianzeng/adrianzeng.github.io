import profile from "../data/profile.json";

export function GET({ site }: { site?: URL }) {
  const origin = (site ? site.toString() : profile.site.domain).replace(/\/$/, "");
  const paths = [
    "/",
    "/en/",
    ...profile.posts.flatMap((p) => [`/posts/${p.slug}/`, `/en/posts/${p.slug}/`]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
