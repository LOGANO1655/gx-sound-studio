const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function decodeHtml(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCodePoint(Number(n)));
}

function clean(value: string): string {
  return decodeHtml(value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")).trim();
}

export default {
  fetch: async (req: Request) => {
    if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
    }

    if (req.method !== "POST") {
      return Response.json({ error: "Use POST." }, { status: 405, headers: corsHeaders });
    }

    try {
      const body = await req.json().catch(() => ({}));
      const query = typeof body.q === "string" ? body.q.trim().slice(0, 180) : "";
      if (!query) {
        return Response.json({ results: [] }, { headers: corsHeaders });
      }

      const response = await fetch("https://html.duckduckgo.com/html/?q=" + encodeURIComponent(query), {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; GXSearch/1.0)",
          "Accept": "text/html",
        },
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) throw new Error("Search provider returned " + response.status);

      const html = await response.text();
      const results: { title: string; description: string; url: string }[] = [];
      const blocks = html.split(/<div[^>]+class="[^"]*result[^"]*results_links[^"]*"[^>]*>/i).slice(1);

      for (const block of blocks) {
        if (results.length >= 8) break;
        const linkMatch = block.match(/<a[^>]+class="[^"]*result__a[^"]*"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i)
          || block.match(/<a[^>]+href="([^"]+)"[^>]+class="[^"]*result__a[^"]*"[^>]*>([\s\S]*?)<\/a>/i);
        if (!linkMatch) continue;

        let url = decodeHtml(linkMatch[1]);
        const redirect = url.match(/[?&]uddg=([^&]+)/);
        if (redirect) {
          try { url = decodeURIComponent(redirect[1]); } catch { /* keep original URL */ }
        }
        if (!/^https?:\/\//i.test(url)) continue;

        const snippetMatch = block.match(/<a[^>]+class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/a>/i)
          || block.match(/<div[^>]+class="[^"]*result__snippet[^"]*"[^>]*>([\s\S]*?)<\/div>/i);

        results.push({
          title: clean(linkMatch[2]) || "Untitled result",
          description: snippetMatch ? clean(snippetMatch[1]) : "Open this website for details.",
          url,
        });
      }

      return Response.json({ results }, { headers: corsHeaders });
    } catch (error) {
      console.error("GX web search error:", error);
      return Response.json(
        { error: "GX search is temporarily unavailable. Please try again." },
        { status: 502, headers: corsHeaders },
      );
    }
  },
};