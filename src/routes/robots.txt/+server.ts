import { SITE_URL } from "$lib/site";

export const prerender = true;

export function GET() {
  return new Response(
    `User-Agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    },
  );
}
