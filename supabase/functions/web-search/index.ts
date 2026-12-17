const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function decodeHtml(value: string): string {
  return value
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_m, n) => String.fromCodePoint(Number(n)));
}
function clean(value: string): string {
  return decodeHtml(value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")).trim();
}
function parseDuck(html: string) {
  const results: {title:string;description:string;url:string}[] = [];
  const patterns = [
    /<a[^>]*class=["'][^"']*result__a[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
    /<a[^>]*class=["'][^"']*result-link[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
  ];
  for (const pattern of patterns) {
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(html)) && results.length < 8) {
      let url = decodeHtml(match[1]);
      const redirect = url.match(/[?&]uddg=([^&]+)/);
      if (redirect) { try { url = decodeURIComponent(redirect[1]); } catch {} }
      if (!/^https?:\/\//i.test(url) || results.some(r => r.url === url)) continue;
      const title = clean(match[2]);
      if (!title) continue;
      const nearby = html.slice(match.index, match.index + 1800);
      const snippetMatch = nearby.match(/class=["'][^"']*(?:result__snippet|result-snippet)[^"']*["'][^>]*>([\s\S]*?)<\/(?:a|div)>/i);
      results.push({title, description: snippetMatch ? clean(snippetMatch[1]) : "Open this website for details.", url});
    }
    if (results.length) break;
  }
  return results;
}
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", {headers:corsHeaders});
  if (req.method !== "POST") return Response.json({error:"Use POST."},{status:405,headers:corsHeaders});
  try {
    const body = await req.json().catch(() => ({}));
    const query = typeof body.q === "string" ? body.q.trim().slice(0,180) : "";
    if (!query) return Response.json({results:[]},{headers:corsHeaders});
    let results: {title:string;description:string;url:string}[] = [];
    // Try DuckDuckGo's lightweight endpoint first, then its full HTML endpoint.
    for (const endpoint of ["https://lite.duckduckgo.com/lite/?q=", "https://html.duckduckgo.com/html/?q="]) {
      try {
        const response = await fetch(endpoint + encodeURIComponent(query), {
          headers: {"User-Agent":"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36","Accept":"text/html"},
          signal: AbortSignal.timeout(8000),
        });
        if (response.ok) results = parseDuck(await response.text());
        if (results.length) break;
      } catch (e) { console.warn("DuckDuckGo endpoint failed", String(e)); }
    }
    // Reliable fallback: Wikipedia's public search API, so a blocked search page
    // never gets misreported as "no results".
    if (!results.length) {
      const response = await fetch("https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(query) + "&format=json&origin=*&srlimit=8", {headers:{"User-Agent":"GXSearch/1.1"}});
      if (response.ok) {
        const data = await response.json();
        results = (data?.query?.search || []).map((item:any) => ({
          title: item.title,
          description: clean(item.snippet || ""),
          url: "https://en.wikipedia.org/wiki/" + encodeURIComponent(item.title.replace(/ /g,"_")),
        }));
      }
    }
    return Response.json({results, provider: results.some(r=>r.url.includes("wikipedia.org")) ? "wikipedia-fallback" : "duckduckgo"}, {headers:corsHeaders});
  } catch (error) {
    console.error("GX web search error:", error);
    return Response.json({error:"GX search is temporarily unavailable. Please try again."},{status:502,headers:corsHeaders});
  }
});