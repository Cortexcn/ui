import path from "node:path";
import { fileURLToPath } from "node:url";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BASELINE_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

/**
 * Sites allowed to show /embed/<slug> in an iframe: the portfolio, plus any
 * local port while developing it next to this app.
 */
const EMBED_FRAME_ANCESTORS = [
  "'self'",
  "https://syedmoinuddin.com",
  "https://*.syedmoinuddin.com",
  ...(process.env.NODE_ENV === "development" ? ["http://localhost:*"] : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The workspace root holds the lockfile and the shared packages, so
  // Turbopack resolves and watches from there rather than from apps/web.
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
  transpilePackages: ["@cortexcn/ui", "geist"],
  serverExternalPackages: ["puppeteer-core"],
  outputFileTracingIncludes: {
    // The markdown routes read the MDX sources at build time.
    "/llms-full.txt": ["./content/docs/**"],
    "/llms.md/[[...slug]]": ["./content/docs/**"],
    // The MCP server reads the docs and the published registry files.
    "/mcp": ["./content/docs/**", "./public/r/**"],
    // The share image route reads its fonts and the Cortexcn mark.
    "/og": ["./lib/og-fonts/**", "./public/img/cortexcn/icon-dark.png"],
    // The purchases page reads one Pro item at a time for license holders.
    "/account/purchases/source/[name]": ["./private/r/**"],
    // ...and hands buyers the packed paid templates and dashboard kits.
    "/account/purchases/download/[slug]": ["./private/templates/**"],
  },
  experimental: {
    // Keeps dev/prod from pulling the entire charts package per MDX page.
    optimizePackageImports: ["@cortexcn/ui", "@cortexcn/ui/charts"],
  },
  async redirects() {
    // The AI Assistant components moved from the docs to Blocks.
    const movedToBlocks = [
      ["reasoning", "ai-reasoning-01"],
      ["chain-of-thought", "ai-chain-of-thought-01"],
      ["shimmer", "ai-shimmer-01"],
    ].map(([component, block]) => ({
      source: `/docs/components/${component}`,
      destination: `/blocks/ai-assistant/${block}`,
      permanent: true,
    }));
    // Cortex, Backgrounds, and Charts moved out of /docs/components into
    // sections of their own. Pages added since then never had the old URL.
    const movedSections = {
      cortex: [
        "command-search",
        "fan-out-diagram",
        "faq-tabs-card",
        "gooey-nav",
        "lanyard-3d",
        "lanyard-badge",
        "line-nav",
        "logos-carousel",
        "marquee",
        "number-ticker",
        "perspective-marquee",
        "sphere-menu",
        "theme-toggle-effect",
        "work-experience",
      ],
      backgrounds: ["light-speed"],
      charts: [
        "area-chart",
        "bar-chart",
        "candlestick-chart",
        "choropleth-chart",
        "composed-chart",
        "funnel-chart",
        "gauge-chart",
        "heatmap-chart",
        "line-chart",
        "profit-loss-line",
        "live-line-chart",
        "pie-chart",
        "radar-chart",
        "ring-chart",
        "scatter-chart",
        "sankey-chart",
        "sunburst-chart",
      ],
    };
    const movedToSections = Object.entries(movedSections).flatMap(
      ([section, slugs]) =>
        slugs.flatMap((slug) =>
          // The page, and its markdown copy for AI agents.
          ["", ".md"].map((suffix) => ({
            source: `/docs/components/${slug}${suffix}`,
            destination: `/docs/${section}/${slug}${suffix}`,
            permanent: true,
          })),
        ),
    );
    // Two templates got new content and new slugs; their old pages, live
    // previews, and case studies keep working.
    const renamedTemplates = [
      ["marketing-ops", "data-checks"],
      ["legal-ai", "team-workspace"],
    ].flatMap(([from, to]) => [
      {
        source: `/templates/${from}`,
        destination: `/templates/${to}`,
        permanent: true,
      },
      {
        source: `/previews/${from}/:path*`,
        destination: `/previews/${to}/:path*`,
        permanent: true,
      },
      { source: `/work/${from}`, destination: `/work/${to}`, permanent: true },
    ]);
    // Templates taken off sale; their pages and previews go to the list.
    const removedTemplates = [
      "ai-travel-app",
      "trek-agency",
      "growth-agency",
      // For a few hours the four page sections were sold as one pack.
      "feature-sections",
    ].flatMap((slug) => [
      {
        source: `/templates/${slug}`,
        destination: "/templates",
        permanent: true,
      },
      {
        source: `/previews/${slug}/:path*`,
        destination: "/templates",
        permanent: true,
      },
    ]);
    return [
      ...movedToBlocks,
      ...movedToSections,
      ...renamedTemplates,
      ...removedTemplates,
      // Skills moved under Integration, next to the MCP server and DESIGN.md.
      {
        source: "/docs/skills",
        destination: "/docs/integration/skills",
        permanent: true,
      },
      {
        source: "/docs/skills.md",
        destination: "/docs/integration/skills.md",
        permanent: true,
      },
      // Addresses Google still asks for that never had a page here.
      {
        source: "/docs/integration",
        destination: "/docs/integration/mcp",
        permanent: true,
      },
      {
        source: "/studio",
        destination: "https://studio.cortexcn.dev/",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      // Markdown copies of docs pages for AI agents: append `.md` to any URL.
      beforeFiles: [
        { source: "/docs.md", destination: "/llms.md" },
        { source: "/docs/:path*.md", destination: "/llms.md/:path*" },
        // The same for the block and template pages.
        ...["blocks", "templates"].flatMap((section) => [
          {
            source: `/${section}.md`,
            destination: `/page.md/${section}`,
          },
          {
            source: `/${section}/:path*.md`,
            destination: `/page.md/${section}/:path*`,
          },
        ]),
      ],
      // Template live previews are static exports in public/previews/<slug>.
      // Multi-page ones, such as the dashboard kits, keep each page in its
      // own folder. Files that exist are served before these run.
      afterFiles: [
        {
          source: "/previews/:slug",
          destination: "/previews/:slug/index.html",
        },
        {
          source: "/previews/:slug/:page",
          destination: "/previews/:slug/:page/index.html",
        },
      ],
    };
  },
  async headers() {
    return [
      {
        // Baseline hardening for every page.
        source: "/:path*",
        headers: BASELINE_HEADERS,
      },
      {
        // Pages stay out of other sites' frames, except the embeds below.
        source: "/:path((?!embed/).*)",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // Live component previews, framed by the sites in EMBED_FRAME_ANCESTORS.
        source: "/embed/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: `frame-ancestors ${EMBED_FRAME_ANCESTORS.join(" ")}`,
          },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
      {
        // Registry files are for the shadcn CLI, not for search results.
        source: "/r/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        // The previews are sample sites; keep them out of search results.
        source: "/previews/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pbs.twimg.com",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],
  },
};

export default withMDX(nextConfig);
