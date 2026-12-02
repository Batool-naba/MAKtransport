#!/usr/bin/env node
/**
 * SEO audit for a running site (no dependencies).
 *   npm run seo:audit                       -> http://localhost:3000
 *   npm run seo:audit -- https://www.makgeneraltransport.com
 * Checks every URL listed in /sitemap.xml (both locales) plus a 404 probe:
 * status, unique title/description, absolute self-canonical, reciprocal hreflang,
 * single H1, html lang/dir, JSON-LD parses, img alt, robots.txt, sitemap integrity
 * and internal links. Exit code 1 if any FAIL. WARN = needs a human look.
 */
const base = (process.argv[2] || process.env.AUDIT_URL || "http://localhost:3000").replace(/\/+$/, "");
const isLocal = /localhost|127\.0\.0\.1/.test(base);
const results = [];
const add = (status, where, msg) => results.push({ status, where, msg });
const get = async (url, opts = {}) => {
  try { return await fetch(url, { redirect: "manual", ...opts }); } catch (e) { return { status: 0, error: e.message, headers: new Headers(), text: async () => "" }; }
};
const attr = (tag, name) => (tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i")) || [])[1];
const decode = (s = "") => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const pathOf = (u) => { try { return new URL(u, base).pathname.replace(/\/+$/, "") || "/"; } catch { return u; } };

// ---- robots.txt
const robots = await get(`${base}/robots.txt`);
const robotsTxt = await robots.text();
add(robots.status === 200 ? "PASS" : "FAIL", "/robots.txt", `status ${robots.status}`);
if (/^\s*Disallow:\s*\/\s*$/im.test(robotsTxt)) add(isLocal ? "WARN" : "FAIL", "/robots.txt", "site-wide Disallow: / (staging mode?)");
else add("PASS", "/robots.txt", "does not block the whole site");
add(/^Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/im.test(robotsTxt) ? "PASS" : "FAIL", "/robots.txt", "declares sitemap");

// ---- sitemap
const sm = await get(`${base}/sitemap.xml`);
const smXml = await sm.text();
add(sm.status === 200 ? "PASS" : "FAIL", "/sitemap.xml", `status ${sm.status}`);
const locs = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
add(locs.length ? "PASS" : "FAIL", "/sitemap.xml", `${locs.length} URLs`);
const origins = new Set(locs.map((l) => new URL(l).origin));
add(origins.size === 1 ? "PASS" : "FAIL", "/sitemap.xml", `single origin: ${[...origins].join(", ")}`);
if (!isLocal) add([...origins][0] === base ? "PASS" : "FAIL", "/sitemap.xml", `origin matches audited host (${base})`);
if (new Set(locs).size !== locs.length) add("FAIL", "/sitemap.xml", "duplicate URLs");

// ---- pages
const pages = {};
const titles = new Map();
const descs = new Map();
const internal = new Set();
for (const loc of locs) {
  const p = pathOf(loc);
  const res = await get(base + p);
  const where = p;
  if (res.status !== 200) { add("FAIL", where, `status ${res.status} (sitemap URLs must be 200 without redirect)`); continue; }
  const html = await res.text();
  const head = html.split("</head>")[0] || html;
  const title = decode((head.match(/<title>([^<]*)<\/title>/i) || [])[1] || "");
  const desc = decode(attr((head.match(/<meta[^>]+name="description"[^>]*>/i) || [""])[0], "content") || "");
  const canon = decode(attr((head.match(/<link[^>]+rel="canonical"[^>]*>/i) || [""])[0], "href") || "");
  const robotsMeta = attr((head.match(/<meta[^>]+name="robots"[^>]*>/i) || [""])[0], "content") || "";
  const alts = {};
  for (const m of head.matchAll(/<link[^>]+rel="alternate"[^>]*>/gi)) {
    const l = attr(m[0], "hrefLang") || attr(m[0], "hreflang");
    if (l) alts[l] = decode(attr(m[0], "href"));
  }
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  const htmlTag = (html.match(/<html[^>]*>/i) || [""])[0];
  const lang = attr(htmlTag, "lang"), dir = attr(htmlTag, "dir");
  const wantLang = p.startsWith("/ar") ? "ar" : "en";

  add(title.length >= 20 && title.length <= 70 ? "PASS" : "WARN", where, `title (${title.length} chars): ${title}`);
  titles.set(title, [...(titles.get(title) || []), p]);
  add(desc.length >= 70 && desc.length <= 175 ? "PASS" : "WARN", where, `description ${desc.length} chars`);
  descs.set(desc, [...(descs.get(desc) || []), p]);
  add(/^https?:\/\//.test(canon) && pathOf(canon) === p ? "PASS" : "FAIL", where, `canonical absolute + self: ${canon || "(missing)"}`);
  add(h1s === 1 ? "PASS" : "FAIL", where, `${h1s} <h1>`);
  add(lang === wantLang && dir === (wantLang === "ar" ? "rtl" : "ltr") ? "PASS" : "FAIL", where, `html lang=${lang} dir=${dir}`);
  const idx = !/noindex/i.test(robotsMeta);
  add(idx ? "PASS" : isLocal ? "WARN" : "FAIL", where, idx ? "indexable" : `robots meta "${robotsMeta}"${isLocal ? " (expected outside production)" : ""}`);
  const needed = ["en-AE", "ar-AE", "x-default"];
  const missing = needed.filter((k) => !alts[k]);
  add(!missing.length && Object.values(alts).every((u) => /^https?:\/\//.test(u)) ? "PASS" : "FAIL", where, missing.length ? `hreflang missing ${missing.join(",")}` : "hreflang en-AE/ar-AE/x-default absolute");
  pages[p] = { alts, canon };

  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); add("PASS", where, "JSON-LD parses"); } catch { add("FAIL", where, "JSON-LD invalid JSON"); }
  }
  const noAlt = [...html.matchAll(/<img\b[^>]*>/gi)].filter((m) => !/\salt=/.test(m[0])).length;
  add(noAlt === 0 ? "PASS" : "FAIL", where, `${noAlt} <img> without alt`);
  for (const m of html.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)"/gi)) internal.add(decode(m[1]).replace(/\/+$/, "") || "/");
}
for (const [t, ps] of titles) if (ps.length > 1) add("FAIL", ps.join(", "), `duplicate title "${t}"`);
for (const [, ps] of descs) if (ps.length > 1) add("FAIL", ps.join(", "), `duplicate description`);

// reciprocal hreflang
for (const [p, info] of Object.entries(pages)) {
  const self = Object.values(info.alts).map(pathOf);
  if (!self.includes(p)) add("FAIL", p, "hreflang set does not include the page itself");
  for (const [code, u] of Object.entries(info.alts)) {
    const q = pages[pathOf(u)];
    if (!q) { add("FAIL", p, `hreflang ${code} -> ${pathOf(u)} is not in sitemap/200`); continue; }
    if (!Object.values(q.alts).map(pathOf).includes(p)) add("FAIL", p, `hreflang ${code} target does not link back`);
  }
}
add("PASS", "hreflang", "reciprocity checked for all pages");

// internal links
const known = new Set(Object.keys(pages));
for (const link of internal) {
  if (known.has(link) || /^\/(_next|api|models|images|fonts|favicon)/.test(link) || /\.\w{2,5}$/.test(link)) continue;
  const r = await get(base + link);
  const ok = r.status === 200 || (r.status >= 300 && r.status < 400);
  add(ok ? "PASS" : "FAIL", link, `internal link status ${r.status}`);
}

// 404 + root
const nf = await get(`${base}/en/this-page-does-not-exist`);
add(nf.status === 404 ? "PASS" : "FAIL", "/en/this-page-does-not-exist", `real 404 (status ${nf.status})`);
const root = await get(`${base}/`);
add(root.status >= 300 && root.status < 400 && /\/(en|ar)\/?$/.test(root.headers.get("location") || "") ? "PASS" : "WARN", "/", `root -> ${root.status} ${root.headers.get("location") || ""}`);

// ---- report
const order = { FAIL: 0, WARN: 1, PASS: 2 };
const fails = results.filter((r) => r.status === "FAIL");
const warns = results.filter((r) => r.status === "WARN");
console.log(`SEO audit of ${base}  (${results.length} checks)`);
for (const r of results.filter((x) => x.status !== "PASS").sort((a, b) => order[a.status] - order[b.status])) console.log(`${r.status}  ${r.where}  ${r.msg}`);
console.log(`\nPASS ${results.length - fails.length - warns.length} | WARN ${warns.length} | FAIL ${fails.length}`);
process.exit(fails.length ? 1 : 0);
