/*
 * Writes lib/page-dates.json: when each page's own content last changed, from
 * the repository history, for `lastmod` in app/sitemap.ts. Google only trusts
 * the date while it is accurate, so a page gets one from the files that hold
 * its words, never from the day of a build. A file with changes that are not
 * committed yet counts as changed today.
 *
 *   node scripts/page-dates.mjs
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const APP = join(dirname(fileURLToPath(import.meta.url)), "..");
const DOC_FILE_RE = /(\/?index)?\.mdx$/;
const TODAY = new Date().toLocaleDateString("sv-SE");

function git(...args) {
  return execFileSync("git", args, { cwd: APP, encoding: "utf8" }).trim();
}

const dirty = new Set(
  git("status", "--porcelain", "--no-renames", "--", ".")
    .split("\n")
    .filter(Boolean)
    .map((line) => line.slice(2).trim().replace("apps/web/", "")),
);

function isDirty(path) {
  return [...dirty].some(
    (file) =>
      file === path ||
      file.startsWith(`${path}/`) ||
      (file.endsWith("/") && path.startsWith(file)),
  );
}

/** The day the newest of these files or folders last changed. */
function changed(...paths) {
  if (paths.some(isDirty)) {
    return TODAY;
  }
  return git("log", "-1", "--format=%cs", "--", ...paths);
}

/** The day a line with this text was last added to a file, or today. */
function lineAdded(text, path) {
  if (isDirty(path)) {
    return TODAY;
  }
  return git("log", "-1", "--format=%cs", `-S${text}`, "--", path) || TODAY;
}

const newest = (...dates) => dates.filter(Boolean).sort().at(-1);
const dates = {};

const SITE = "app/(site)";
const PAGES = {
  "/ui-home": ["app/(ui-home)/ui-home", "components/ui-home"],
  "/pro": ["app/(pro)/pro", "components/pro"],
  "/ai": ["app/(ui-home)/ai", "components/ai"],
  "/pricing": ["app/(ui-home)/plans", "components/plans"],
  "/blocks": [`${SITE}/(home)/blocks/page.tsx`, "blocks/categories.ts"],
  categories: [
    `${SITE}/(home)/blocks/[category]/page.tsx`,
    "blocks/category-about.ts",
    "blocks/categories.ts",
  ],
  "/mcp-server": [`${SITE}/(home)/mcp-server`],
  "/dashboard-kits": [`${SITE}/(home)/dashboard-kits`],
  "/design-systems": [`${SITE}/design-systems`],
  "/": [`${SITE}/(landing)/page.tsx`, "components/landing"],
  "/services": [`${SITE}/(landing)/services`, "components/services"],
  "/studio-pricing": [`${SITE}/(landing)/pricing`, "components/pricing"],
  "/custom": [`${SITE}/(landing)/custom`, "components/custom"],
  "/work": [`${SITE}/(landing)/work`, "lib/work.ts"],
  "/about": [`${SITE}/(landing)/about`],
  "/contact": [`${SITE}/(landing)/contact`, "components/contact"],
  "/privacy": [`${SITE}/(landing)/privacy`],
  "/terms": [`${SITE}/(landing)/terms`],
  "/refunds": [`${SITE}/(landing)/refunds`],
};
for (const [path, files] of Object.entries(PAGES)) {
  dates[path] = changed(...files);
}

const blockPage = changed(`${SITE}/(home)/blocks/[category]/[block]/page.tsx`);
for (const entry of readdirSync(join(APP, "blocks"), { withFileTypes: true })) {
  if (entry.isDirectory() && !entry.name.startsWith("_")) {
    dates[`block:${entry.name}`] = newest(
      blockPage,
      changed(`blocks/${entry.name}`),
      lineAdded(`"${entry.name}": {`, "blocks/about.ts"),
    );
  }
}

dates.templates = changed(`${SITE}/(home)/templates/[slug]/page.tsx`);
dates.charts = changed(`${SITE}/(home)/charts/[chart]/page.tsx`);

const DOCS = "content/docs";
const search = readFileSync(join(APP, "lib/docs-search.ts"), "utf8");
for (const file of readdirSync(join(APP, DOCS), { recursive: true })) {
  const name = String(file).replaceAll("\\", "/");
  if (!name.endsWith(".mdx")) {
    continue;
  }
  const slug = name.replace(DOC_FILE_RE, "");
  const url = slug ? `/docs/${slug}` : "/docs";
  dates[url] = newest(
    changed(`${DOCS}/${name}`),
    search.includes(`"${url}": {`)
      ? lineAdded(`"${url}": {`, "lib/docs-search.ts")
      : undefined,
  );
}

const sorted = Object.fromEntries(
  Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)),
);
writeFileSync(
  join(APP, "lib/page-dates.json"),
  `${JSON.stringify(sorted, null, 2)}\n`,
);
console.log(`${Object.keys(sorted).length} dates written`);
