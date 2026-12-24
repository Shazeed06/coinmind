import { site } from "@/lib/site";
import sitemap from "@/app/sitemap";

// GET /api/indexnow: submits every indexable URL to IndexNow (Bing, Yandex, Naver,
// Seznam). Trigger after each deploy.
// Requires header: x-indexnow-secret: <INDEXNOW_SECRET env var>
export const dynamic = "force-dynamic";

// Same list as the sitemap, so only indexable pages are ever submitted.
function allUrls(): string[] {
  return sitemap().map((e) => e.url);
}

export async function GET(request: Request) {
  const secret = process.env.INDEXNOW_SECRET;
  if (secret) {
    const provided = request.headers.get("x-indexnow-secret");
    if (provided !== secret) {
      return Response.json({ error: "Unauthorized" }, { status: 403 });
    }
  }
  const host = new URL(site.url).host;
  const urlList = allUrls();
  const body = {
    host,
    key: site.indexNowKey,
    keyLocation: `${site.url}/${site.indexNowKey}.txt`,
    urlList,
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
    });
    return Response.json({
      submitted: urlList.length,
      indexNowStatus: res.status,
      ok: res.ok,
    });
  } catch (err) {
    return Response.json(
      { error: "IndexNow submission failed", detail: String(err) },
      { status: 500 }
    );
  }
}
