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
function unwrapSearchUrl(raw: string): string {
  let url = decodeHtml(raw);
  if (url.startsWith("//")) url = "https:" + url;
  try {
    const parsed = new URL(url, "https://duckduckgo.com");
    const target = parsed.searchParams.get("uddg") || parsed.searchParams.get("url");
    if (target) url = target;
  } catch {}
  return url;
}
function parseDuck(html: string) {
  const results: {title:string;description:string;url:string}[] = [];
  const anchors = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;
  while ((match = anchors.exec(html)) && results.length < 8) {
    const attrs = match[1];
    const className = (attrs.match(/class=["']([^"']*)["']/i)?.[1] || "").toLowerCase();
    if (!/(result__a|result-link)/.test(className)) continue;
    const href = attrs.match(/href=["']([^"']+)["']/i)?.[1];
    if (!href) continue;
    const url = unwrapSearchUrl(href);
    if (!/^https?:\/\//i.test(url) || results.some(r => r.url === url)) continue;
    const title = clean(match[2]);
    if (!title) continue;
    const nearby = html.slice(match.index, match.index + 2200);
    const snippetMatch = nearby.match(/class=["'][^"']*(?:result__snippet|result-snippet|result-snippet__content)[^"']*["'][^>]*>([\s\S]*?)<\/(?:a|div)>/i);
    results.push({title,description:snippetMatch?clean(snippetMatch[1]):"Open this website for details.",url});
  }
  return results;
}
function parseBing(html: string) {
  const results: {title:string;description:string;url:string}[] = [];
  const blocks = html.match(/<li class=["']b_algo["'][\s\S]*?<\/li>/gi) || [];
  for (const block of blocks) {
    const match = block.match(/<h2[^>]*>\s*<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    if (!match) continue;
    const url = unwrapSearchUrl(match[1]);
    if (!/^https?:\/\//i.test(url) || results.some(r => r.url === url)) continue;
    const snippet = block.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    results.push({title:clean(match[2]),description:snippet?clean(snippet[1]):"Open this website for details.",url});
    if (results.length >= 8) break;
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
    const headers = {"User-Agent":"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36","Accept":"text/html,application/xhtml+xml"};
    // Try general web search providers before the encyclopedia fallback.
    for (const endpoint of ["https://lite.duckduckgo.com/lite/?q=", "https://html.duckduckgo.com/html/?q="]) {
      try {
        const response = await fetch(endpoint + encodeURIComponent(query), {headers,signal:AbortSignal.timeout(8000)});
        if (response.ok) results = parseDuck(await response.text());
        if (results.length) break;
      } catch (e) { console.warn("DuckDuckGo endpoint failed", String(e)); }
    }
    if (!results.length) {
      try {
        const response = await fetch("https://www.bing.com/search?q=" + encodeURIComponent(query), {headers,signal:AbortSignal.timeout(8000)});
        if (response.ok) results = parseBing(await response.text());
      } catch (e) { console.warn("Bing search failed", String(e)); }
    }
    // Wikipedia is only a last-resort fallback if both general web providers fail.
    if (!results.length) {
      try {
        const response = await fetch("https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(query) + "&format=json&origin=*&srlimit=8", {headers:{"User-Agent":"GXSearch/1.2"}});
        if (response.ok) {
          const data = await response.json();
          results = (data?.query?.search || []).map((item:any) => ({
            title:item.title,description:clean(item.snippet || ""),
            url:"https://en.wikipedia.org/wiki/" + encodeURIComponent(item.title.replace(/ /g,"_")),
          }));
        }
      } catch (e) { console.warn("Wikipedia fallback failed", String(e)); }
    }
    const provider = results.some(r=>r.url.includes("wikipedia.org")) ? "wikipedia-fallback" : results.length ? "general-web" : "none";
    return Response.json({results,provider}, {headers:corsHeaders});
  } catch (error) {
    console.error("GX web search error:", error);
    return Response.json({error:"GX search is temporarily unavailable. Please try again."},{status:502,headers:corsHeaders});
  }
});