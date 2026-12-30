/**
 * Tell Bing and the other IndexNow search engines which
 * pages changed. Google does not take part: it reads the sitemap instead.
 *
 * Run it after a deploy:
 *   node apps/web/scripts/indexnow.mjs            every page in the sitemap
 *   node apps/web/scripts/indexnow.mjs /templates only addresses with this in them
 *   node apps/web/scripts/indexnow.mjs --dry-run  print, send nothing
 *
 * The key is public by design: each host serves it at /<key>.txt to show that
 * the sender runs the site.
 */

const KEY = "c59395934e6f01ba57c563dd4a74d292";
const SITEMAP = "https://www.cortexcn.dev/sitemap.xml";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const LOC_RE = /<loc>([^<]+)<\/loc>/g;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const filter = args.find((arg) => !arg.startsWith("--")) ?? "";

const xml = await (await fetch(SITEMAP)).text();
const byHost = new Map();
for (const [, url] of xml.matchAll(LOC_RE)) {
  if (url.includes(filter)) {
    const { host } = new URL(url);
    byHost.set(host, [...(byHost.get(host) ?? []), url]);
  }
}

// One request per host: a key only speaks for the host that serves it.
for (const [host, urlList] of byHost) {
  if (dryRun) {
    console.log(`${host}: ${urlList.length} pages`);
    continue;
  }
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: KEY,
      keyLocation: `https://${host}/${KEY}.txt`,
      urlList,
    }),
  });
  console.log(`${host}: ${urlList.length} pages, ${response.status}`);
  if (!response.ok) {
    process.exitCode = 1;
  }
}
