export interface Env {
  GSC_SITE_URL?: string;
  GA4_PROPERTY_ID?: string;
  GOOGLE_SERVICE_ACCOUNT_JSON?: string;
  MCP_AUTH_TOKEN?: string;
}

interface ServiceAccountKey {
  client_email: string;
  private_key: string;
  project_id?: string;
}

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

const TOKEN_CACHE = new Map<string, { accessToken: string; expiresAt: number }>();

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Accept, Mcp-Session-Id, Last-Event-ID, MCP-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, MCP-Protocol-Version",
};

function jsonResponse(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

function base64UrlEncode(input: Uint8Array | string): string {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function pemToArrayBuffer(pem: string): ArrayBuffer {
  const b64 = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function parseServiceAccount(env: Env): ServiceAccountKey | null {
  if (!env.GOOGLE_SERVICE_ACCOUNT_JSON) return null;
  const raw = env.GOOGLE_SERVICE_ACCOUNT_JSON.trim();
  if (!raw) return null;
  const parsed = JSON.parse(raw) as ServiceAccountKey;
  if (!parsed.client_email || !parsed.private_key) {
    throw new Error("Invalid GOOGLE_SERVICE_ACCOUNT_JSON: missing client_email or private_key.");
  }
  return parsed;
}

async function getAccessToken(env: Env, scopes: string[]): Promise<{ token: string; key: ServiceAccountKey }> {
  const key = parseServiceAccount(env);
  if (!key) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON secret is not configured on this Worker.");
  }

  const scopeKey = `${key.client_email}:${scopes.join(" ")}`;
  const cached = TOKEN_CACHE.get(scopeKey);
  const nowSec = Math.floor(Date.now() / 1000);
  if (cached && cached.expiresAt - 120 > nowSec) {
    return { token: cached.accessToken, key };
  }

  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: key.client_email,
      scope: scopes.join(" "),
      aud: "https://oauth2.googleapis.com/token",
      iat: nowSec,
      exp: nowSec + 3600,
    })
  );

  const signingInput = `${header}.${claim}`;
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    pemToArrayBuffer(key.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    new TextEncoder().encode(signingInput)
  );

  const jwt = `${signingInput}.${base64UrlEncode(new Uint8Array(signature))}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  const tokenJson = (await tokenRes.json()) as { access_token?: string; expires_in?: number; error?: string; error_description?: string };
  if (!tokenRes.ok || !tokenJson.access_token) {
    throw new Error(`OAuth token exchange failed: ${tokenJson.error_description || tokenJson.error || tokenRes.status}`);
  }

  const expiresIn = tokenJson.expires_in || 3600;
  TOKEN_CACHE.set(scopeKey, { accessToken: tokenJson.access_token, expiresAt: nowSec + expiresIn });
  return { token: tokenJson.access_token, key };
}

async function googleFetch<T = Record<string, unknown>>(
  url: string,
  token: string,
  init: { method?: string; body?: unknown } = {}
): Promise<T> {
  const res = await fetch(url, {
    method: init.method || "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
  });

  const data = (await res.json()) as { error?: { message?: string; code?: number } } & T;
  if (!res.ok) {
    const msg = data?.error?.message || `Google API HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

function getFallbackDates(): { startDate: string; endDate: string } {
  const now = new Date();
  const end = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
  const start = new Date(now.getTime() - 31 * 24 * 60 * 60 * 1000);
  return {
    startDate: start.toISOString().split("T")[0],
    endDate: end.toISOString().split("T")[0],
  };
}

function buildTools(env: Env) {
  const defaultSite = env.GSC_SITE_URL || "https://www.coinmind.in/";
  return [
    {
      name: "google_test_connection",
      description:
        "Checks whether the Google Service Account credentials are valid, tests connectivity to Google Search Console and Google Analytics 4, and lists accessible sites/properties.",
      inputSchema: {
        type: "object",
        properties: {
          propertyId: {
            type: "string",
            description: "Optional GA4 numeric Property ID override.",
          },
        },
      },
    },
    {
      name: "gsc_list_sites",
      description:
        "Lists all websites/properties verified in Google Search Console that this service account has permission to access.",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "gsc_query_search_analytics",
      description:
        "Queries Google Search Console search performance data: clicks, impressions, CTR, and average position.",
      inputSchema: {
        type: "object",
        properties: {
          siteUrl: {
            type: "string",
            description: `Website URL or sc-domain property. Defaults to '${defaultSite}'.`,
          },
          startDate: { type: "string", description: "Start date in YYYY-MM-DD format (default: 28 days ago)." },
          endDate: { type: "string", description: "End date in YYYY-MM-DD format (default: 3 days ago due to GSC data latency)." },
          dimensions: {
            type: "array",
            items: { type: "string", enum: ["query", "page", "country", "device", "date", "searchAppearance"] },
            description: "Dimensions to group results by, e.g. ['query'], ['page'], or ['query', 'page']. Default is ['query'].",
          },
          rowLimit: { type: "number", description: "Maximum number of rows to return (default: 25, max: 1000)." },
          startRow: { type: "number", description: "Zero-based row index to start from for pagination (default: 0)." },
          type: { type: "string", enum: ["web", "image", "video", "news", "discover"], description: "Search type (default: 'web')." },
        },
      },
    },
    {
      name: "gsc_inspect_url",
      description:
        "Inspects a specific URL in Google Search Console using the URL Inspection API to check index status, crawl status, mobile friendliness, etc.",
      inputSchema: {
        type: "object",
        required: ["inspectionUrl"],
        properties: {
          inspectionUrl: { type: "string", description: "The full URL to inspect, e.g. 'https://coinmind.in/calculators/sip'." },
          siteUrl: { type: "string", description: `The GSC property URL. Defaults to '${defaultSite}'.` },
        },
      },
    },
    {
      name: "gsc_list_sitemaps",
      description:
        "Lists submitted sitemaps for the site in Google Search Console, including last downloaded time, status, and error counts.",
      inputSchema: {
        type: "object",
        properties: {
          siteUrl: { type: "string", description: `Website URL. Defaults to '${defaultSite}'.` },
        },
      },
    },
    {
      name: "ga4_run_report",
      description: "Runs a custom report on Google Analytics 4 (GA4) with flexible metrics and dimensions.",
      inputSchema: {
        type: "object",
        properties: {
          propertyId: { type: "string", description: "GA4 numeric Property ID (e.g. '123456789'). Defaults to GA4_PROPERTY_ID env var." },
          startDate: { type: "string", description: "Start date (e.g. 'YYYY-MM-DD', '7daysAgo', '28daysAgo', '30daysAgo'). Default: '28daysAgo'." },
          endDate: { type: "string", description: "End date (e.g. 'YYYY-MM-DD', 'today', 'yesterday'). Default: 'today'." },
          metrics: {
            type: "array",
            items: { type: "string" },
            description: "GA4 metrics to query, e.g. ['activeUsers', 'screenPageViews', 'sessions', 'bounceRate', 'averageSessionDuration']. Default: ['activeUsers', 'screenPageViews', 'sessions'].",
          },
          dimensions: {
            type: "array",
            items: { type: "string" },
            description: "GA4 dimensions to group by, e.g. ['pagePath'], ['date'], ['sessionDefaultChannelGroup'], ['city']. Default: ['pagePath'].",
          },
          limit: { type: "number", description: "Maximum number of rows to return (default: 25)." },
        },
      },
    },
    {
      name: "ga4_get_top_pages",
      description: "Convenient helper to retrieve top visited pages on the website from Google Analytics 4.",
      inputSchema: {
        type: "object",
        properties: {
          propertyId: { type: "string", description: "GA4 numeric Property ID. Defaults to env GA4_PROPERTY_ID." },
          startDate: { type: "string", description: "Start date (default: '28daysAgo')." },
          endDate: { type: "string", description: "End date (default: 'today')." },
          limit: { type: "number", description: "Number of top pages to return (default: 20)." },
        },
      },
    },
    {
      name: "ga4_get_traffic_sources",
      description: "Retrieves traffic sources breakdown (channels, sources, mediums, sessions, active users) from GA4.",
      inputSchema: {
        type: "object",
        properties: {
          propertyId: { type: "string", description: "GA4 numeric Property ID. Defaults to env GA4_PROPERTY_ID." },
          startDate: { type: "string", description: "Start date (default: '28daysAgo')." },
          endDate: { type: "string", description: "End date (default: 'today')." },
          breakdown: { type: "string", enum: ["channel", "source_medium"], description: "Breakdown by default channel group ('channel') or source/medium ('source_medium'). Default: 'channel'." },
        },
      },
    },
    {
      name: "ga4_get_realtime",
      description: "Retrieves live active visitors in the last 30 minutes from GA4 Realtime reporting.",
      inputSchema: {
        type: "object",
        properties: {
          propertyId: { type: "string", description: "GA4 numeric Property ID. Defaults to env GA4_PROPERTY_ID." },
        },
      },
    },
  ];
}

const GSC_SCOPE = ["https://www.googleapis.com/auth/webmasters.readonly"];
const GA4_SCOPE = ["https://www.googleapis.com/auth/analytics.readonly"];

interface Ga4ReportResponse {
  rowCount?: number;
  dimensionHeaders?: Array<{ name?: string }>;
  metricHeaders?: Array<{ name?: string }>;
  rows?: Array<{
    dimensionValues?: Array<{ value?: string }>;
    metricValues?: Array<{ value?: string }>;
  }>;
}

async function callTool(name: string, args: Record<string, unknown>, env: Env) {
  const defaultSite = env.GSC_SITE_URL || "https://www.coinmind.in/";
  const defaultProp = env.GA4_PROPERTY_ID || "";

  if (name === "google_test_connection") {
    let key: ServiceAccountKey | null = null;
    try {
      key = parseServiceAccount(env);
    } catch (err) {
      return {
        isError: true,
        content: [{ type: "text", text: JSON.stringify({ status: "invalid_credentials", message: (err as Error).message }, null, 2) }],
      };
    }

    if (!key) {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                status: "credentials_missing",
                message: "GOOGLE_SERVICE_ACCOUNT_JSON secret is not configured on the Cloudflare Worker yet.",
              },
              null,
              2
            ),
          },
        ],
      };
    }

    let gscStatus = "Not tested";
    let ga4Status = "Not tested";
    let accessibleSites: Array<{ siteUrl?: string; permissionLevel?: string }> = [];
    const notes: string[] = [];

    try {
      const { token } = await getAccessToken(env, GSC_SCOPE);
      const res = await googleFetch<{ siteEntry?: Array<{ siteUrl?: string; permissionLevel?: string }> }>(
        "https://www.googleapis.com/webmasters/v3/sites",
        token
      );
      accessibleSites = (res.siteEntry || []).map((s) => ({
        siteUrl: s.siteUrl,
        permissionLevel: s.permissionLevel,
      }));
      gscStatus = `Connected! ${accessibleSites.length} site(s) found.`;
    } catch (err) {
      gscStatus = `Error: ${(err as Error).message}`;
      notes.push("Verify Search Console API is enabled and the Service Account email is added as a GSC user.");
    }

    const propertyId = (args.propertyId as string) || defaultProp;
    if (!propertyId) {
      ga4Status = "GA4 Property ID not provided. Set GA4_PROPERTY_ID or pass propertyId.";
    } else {
      try {
        const { token } = await getAccessToken(env, GA4_SCOPE);
        const rt = await googleFetch<Ga4ReportResponse>(
          `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runRealtimeReport`,
          token,
          { method: "POST", body: { metrics: [{ name: "activeUsers" }] } }
        );
        const activeUsers = rt.rows?.[0]?.metricValues?.[0]?.value || "0";
        ga4Status = `Connected! Realtime active users: ${activeUsers}`;
      } catch (err) {
        ga4Status = `Error: ${(err as Error).message}`;
        notes.push("Verify Google Analytics Data API is enabled and the Service Account has Viewer access in GA4.");
      }
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              serviceAccountEmail: key.client_email,
              projectId: key.project_id,
              credentialsFound: true,
              googleSearchConsole: { status: gscStatus, sites: accessibleSites },
              googleAnalytics4: { status: ga4Status, configuredPropertyId: propertyId || "None" },
              setupNotes: notes,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  if (name === "gsc_list_sites") {
    const { token } = await getAccessToken(env, GSC_SCOPE);
    const res = await googleFetch<{ siteEntry?: unknown[] }>("https://www.googleapis.com/webmasters/v3/sites", token);
    return { content: [{ type: "text", text: JSON.stringify(res.siteEntry || [], null, 2) }] };
  }

  if (name === "gsc_query_search_analytics") {
    const siteUrl = (args.siteUrl as string) || defaultSite;
    const fallback = getFallbackDates();
    const startDate = (args.startDate as string) || fallback.startDate;
    const endDate = (args.endDate as string) || fallback.endDate;
    const dimensions = (args.dimensions as string[]) || ["query"];
    const rowLimit = Math.min(Number(args.rowLimit) || 25, 1000);
    const startRow = Number(args.startRow) || 0;
    const type = (args.type as string) || "web";

    const { token } = await getAccessToken(env, GSC_SCOPE);
    const res = await googleFetch<{ rows?: unknown[] }>(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
      token,
      { method: "POST", body: { startDate, endDate, dimensions, rowLimit, startRow, type } }
    );

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              siteUrl,
              dateRange: { startDate, endDate },
              dimensions,
              rowsReturned: res.rows?.length || 0,
              rows: res.rows || [],
            },
            null,
            2
          ),
        },
      ],
    };
  }

  if (name === "gsc_inspect_url") {
    const inspectionUrl = args.inspectionUrl as string;
    if (!inspectionUrl) throw new Error("inspectionUrl is required.");
    const siteUrl = (args.siteUrl as string) || defaultSite;

    const { token } = await getAccessToken(env, GSC_SCOPE);
    const res = await googleFetch<{ inspectionResult?: unknown }>(
      "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
      token,
      { method: "POST", body: { inspectionUrl, siteUrl } }
    );

    return { content: [{ type: "text", text: JSON.stringify(res.inspectionResult || {}, null, 2) }] };
  }

  if (name === "gsc_list_sitemaps") {
    const siteUrl = (args.siteUrl as string) || defaultSite;
    const { token } = await getAccessToken(env, GSC_SCOPE);
    const res = await googleFetch<{ sitemap?: unknown[] }>(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/sitemaps`,
      token
    );
    return { content: [{ type: "text", text: JSON.stringify(res.sitemap || [], null, 2) }] };
  }

  if (name === "ga4_run_report") {
    const propertyId = (args.propertyId as string) || defaultProp;
    if (!propertyId) throw new Error("GA4 Property ID is required.");

    const metrics = ((args.metrics as string[]) || ["activeUsers", "screenPageViews", "sessions"]).map((m) => ({ name: m }));
    const dimensions = ((args.dimensions as string[]) || ["pagePath"]).map((d) => ({ name: d }));
    const dateRanges = [{ startDate: (args.startDate as string) || "28daysAgo", endDate: (args.endDate as string) || "today" }];
    const limit = String(Number(args.limit) || 25);

    const { token } = await getAccessToken(env, GA4_SCOPE);
    const response = await googleFetch<Ga4ReportResponse>(
      `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`,
      token,
      { method: "POST", body: { dateRanges, dimensions, metrics, limit } }
    );

    const formattedRows = (response.rows || []).map((row) => {
      const item: Record<string, string | undefined> = {};
      row.dimensionValues?.forEach((dim, idx) => {
        const dimName = response.dimensionHeaders?.[idx]?.name || `dimension_${idx}`;
        item[dimName] = dim.value;
      });
      row.metricValues?.forEach((met, idx) => {
        const metName = response.metricHeaders?.[idx]?.name || `metric_${idx}`;
        item[metName] = met.value;
      });
      return item;
    });

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ propertyId, totalRows: response.rowCount || formattedRows.length, rows: formattedRows }, null, 2),
        },
      ],
    };
  }

  if (name === "ga4_get_top_pages") {
    const propertyId = (args.propertyId as string) || defaultProp;
    if (!propertyId) throw new Error("GA4 Property ID is required.");

    const { token } = await getAccessToken(env, GA4_SCOPE);
    const response = await googleFetch<Ga4ReportResponse>(
      `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`,
      token,
      {
        method: "POST",
        body: {
          dateRanges: [{ startDate: (args.startDate as string) || "28daysAgo", endDate: (args.endDate as string) || "today" }],
          dimensions: [{ name: "pagePath" }, { name: "pageTitle" }],
          metrics: [
            { name: "screenPageViews" },
            { name: "activeUsers" },
            { name: "averageSessionDuration" },
            { name: "bounceRate" },
          ],
          orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
          limit: String(Number(args.limit) || 20),
        },
      }
    );

    const pages = (response.rows || []).map((row) => ({
      path: row.dimensionValues?.[0]?.value,
      title: row.dimensionValues?.[1]?.value,
      pageViews: row.metricValues?.[0]?.value,
      activeUsers: row.metricValues?.[1]?.value,
      avgDurationSec: Math.round(Number(row.metricValues?.[2]?.value || 0)),
      bounceRate: `${(Number(row.metricValues?.[3]?.value || 0) * 100).toFixed(1)}%`,
    }));

    return { content: [{ type: "text", text: JSON.stringify({ propertyId, pages }, null, 2) }] };
  }

  if (name === "ga4_get_traffic_sources") {
    const propertyId = (args.propertyId as string) || defaultProp;
    if (!propertyId) throw new Error("GA4 Property ID is required.");
    const dim = args.breakdown === "source_medium" ? { name: "sessionSourceMedium" } : { name: "sessionDefaultChannelGroup" };

    const { token } = await getAccessToken(env, GA4_SCOPE);
    const response = await googleFetch<Ga4ReportResponse>(
      `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runReport`,
      token,
      {
        method: "POST",
        body: {
          dateRanges: [{ startDate: (args.startDate as string) || "28daysAgo", endDate: (args.endDate as string) || "today" }],
          dimensions: [dim],
          metrics: [{ name: "sessions" }, { name: "activeUsers" }, { name: "engagementRate" }],
          orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
        },
      }
    );

    const sources = (response.rows || []).map((row) => ({
      source: row.dimensionValues?.[0]?.value,
      sessions: row.metricValues?.[0]?.value,
      activeUsers: row.metricValues?.[1]?.value,
      engagementRate: `${(Number(row.metricValues?.[2]?.value || 0) * 100).toFixed(1)}%`,
    }));

    return { content: [{ type: "text", text: JSON.stringify({ propertyId, sources }, null, 2) }] };
  }

  if (name === "ga4_get_realtime") {
    const propertyId = (args.propertyId as string) || defaultProp;
    if (!propertyId) throw new Error("GA4 Property ID is required.");

    const { token } = await getAccessToken(env, GA4_SCOPE);
    const response = await googleFetch<Ga4ReportResponse>(
      `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(propertyId)}:runRealtimeReport`,
      token,
      {
        method: "POST",
        body: {
          dimensions: [{ name: "unifiedScreenName" }],
          metrics: [{ name: "activeUsers" }],
        },
      }
    );

    let totalActive = 0;
    const pages = (response.rows || []).map((row) => {
      const users = Number(row.metricValues?.[0]?.value || 0);
      totalActive += users;
      return { screen: row.dimensionValues?.[0]?.value, activeUsers: users };
    });

    return {
      content: [{ type: "text", text: JSON.stringify({ propertyId, totalActiveUsers30m: totalActive, pages }, null, 2) }],
    };
  }

  throw new Error(`Unknown tool: ${name}`);
}

async function handleJsonRpc(msg: JsonRpcRequest, env: Env, sessionId: string) {
  const id = msg.id ?? null;
  if (msg.method === "notifications/initialized" || msg.method === "notifications/cancelled") {
    return null;
  }

  try {
    if (msg.method === "initialize") {
      const requestedVersion = (msg.params?.protocolVersion as string) || "2025-03-26";
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: requestedVersion,
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "coinmind-gagsc-mcp", version: "1.0.0" },
        },
      };
    }

    if (msg.method === "ping") {
      return { jsonrpc: "2.0", id, result: {} };
    }

    if (msg.method === "tools/list") {
      return { jsonrpc: "2.0", id, result: { tools: buildTools(env) } };
    }

    if (msg.method === "tools/call") {
      const params = msg.params || {};
      const toolName = params.name as string;
      const toolArgs = (params.arguments as Record<string, unknown>) || {};
      try {
        const result = await callTool(toolName, toolArgs, env);
        return { jsonrpc: "2.0", id, result };
      } catch (err) {
        return {
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Error executing ${toolName}: ${(err as Error).message}` }],
          },
        };
      }
    }

    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${msg.method}` },
    };
  } catch (err) {
    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32603, message: (err as Error).message },
    };
  }
}

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i];
  return diff === 0;
}

function isAuthorized(request: Request, url: URL, env: Env): boolean {
  const expected = env.MCP_AUTH_TOKEN?.trim();
  if (!expected) return true;
  const auth = request.headers.get("Authorization") || "";
  const bearer = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const queryToken = url.searchParams.get("token") || url.searchParams.get("key") || "";
  const candidate = bearer || queryToken;
  return candidate ? timingSafeEqual(candidate, expected) : false;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if ((url.pathname === "/" || url.pathname === "/health") && request.method === "GET") {
      return jsonResponse({
        ok: true,
        service: "coinmind-gagsc-mcp",
        version: "1.0.0",
        transport: "streamable-http",
        mcpEndpoint: `${url.origin}/mcp`,
        configured: {
          gscSiteUrl: env.GSC_SITE_URL || "https://www.coinmind.in/",
          ga4PropertyId: env.GA4_PROPERTY_ID || "",
          hasGoogleCredentials: Boolean(env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim()),
          authProtected: Boolean(env.MCP_AUTH_TOKEN?.trim()),
        },
        tools: buildTools(env).map((t) => t.name),
      });
    }

    if (url.pathname === "/mcp" || url.pathname === "/") {
      if (!isAuthorized(request, url, env)) {
        return jsonResponse(
          {
            jsonrpc: "2.0",
            id: null,
            error: { code: -32001, message: "Unauthorized: pass Authorization: Bearer <token> or ?token=<token>." },
          },
          401
        );
      }

      if (request.method === "GET") {
        return new Response("Method Not Allowed: send JSON-RPC POST requests to /mcp.", {
          status: 405,
          headers: { Allow: "POST, DELETE, OPTIONS", ...CORS_HEADERS },
        });
      }

      if (request.method === "DELETE") {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      if (request.method === "POST") {
        let payload: JsonRpcRequest | JsonRpcRequest[];
        try {
          payload = (await request.json()) as JsonRpcRequest | JsonRpcRequest[];
        } catch {
          return jsonResponse({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error: invalid JSON" } }, 400);
        }

        const sessionId = request.headers.get("Mcp-Session-Id") || crypto.randomUUID();
        const extraHeaders = { "Mcp-Session-Id": sessionId };

        if (Array.isArray(payload)) {
          const results = (await Promise.all(payload.map((m) => handleJsonRpc(m, env, sessionId)))).filter(
            (r): r is NonNullable<typeof r> => r !== null
          );
          if (results.length === 0) return new Response(null, { status: 202, headers: { ...CORS_HEADERS, ...extraHeaders } });
          return jsonResponse(results, 200, extraHeaders);
        }

        const result = await handleJsonRpc(payload, env, sessionId);
        if (result === null) {
          return new Response(null, { status: 202, headers: { ...CORS_HEADERS, ...extraHeaders } });
        }
        return jsonResponse(result, 200, extraHeaders);
      }
    }

    return jsonResponse({ error: "Not found", endpoints: ["/health", "/mcp"] }, 404);
  },
};
