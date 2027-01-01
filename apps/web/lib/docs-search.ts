/*
 * Search titles and descriptions for the docs pages whose own ones are too
 * short or too long for a result: the charts, Cortex, the chart utilities, and
 * the guides. The words are the ones people search for, such as "react sankey
 * diagram". The page itself keeps its short name and its full description.
 * The /docs/components pages need no entry: their title comes from a pattern
 * and their description is written for search already.
 */

export interface DocsSearch {
  /** The title in search results; the site name is added after it. */
  title: string;
  /** The description in search results, up to about 155 characters. */
  text: string;
}

export const DOCS_SEARCH: Record<string, DocsSearch> = {
  "/docs": {
    title: "shadcn/ui components, charts, and blocks: docs",
    text: "Start here: a shadcn/ui registry of React components, animated charts, blocks, and backgrounds. One command installs an item and the source file is yours.",
  },
  "/docs/installation": {
    title: "Install Cortexcn with the shadcn CLI",
    text: "Add Cortexcn components to a React or Next.js project with the shadcn CLI. No setup beyond shadcn init, with a dry run and pinned revisions.",
  },
  "/docs/theming": {
    title: "Theme shadcn/ui charts with CSS variables",
    text: "Set chart colors, grid lines, tooltips, and dark mode with CSS custom properties, without changing the component code.",
  },
  "/docs/integration/mcp": {
    title: "Set up the shadcn/ui MCP server in your editor",
    text: "Connect Claude Code, Cursor, and other AI assistants to a hosted shadcn/ui MCP server that searches, reads, and installs components, blocks, and charts.",
  },
  "/docs/integration/skills": {
    title: "shadcn/ui agent skills for Claude and Cursor",
    text: "Skills that teach Claude Code, Codex, Cursor, and GitHub Copilot to find, install, and style Cortexcn components, blocks, and charts.",
  },
  "/docs/integration/design-md": {
    title: "DESIGN.md for AI coding agents, shadcn/ui",
    text: "A DESIGN.md file with Cortexcn's design system, so Claude Code, Codex, and Cursor build interfaces that follow the same colors, type, and spacing.",
  },

  "/docs/components": {
    title: "shadcn/ui components for React and Next.js",
    text: "Every React component in the Cortexcn registry: buttons, dialogs, forms, menus, and sidebars, plus animated components, backgrounds, and charts.",
  },
  "/docs/cortex": {
    title: "Animated React components for shadcn/ui",
    text: "Cortexcn originals you won't find in shadcn/ui: animated diagrams, marquees, navigation, 3D badges, and theme effects for React and Tailwind CSS.",
  },
  "/docs/backgrounds": {
    title: "Animated React backgrounds for shadcn/ui",
    text: "Full-bleed animated backgrounds for hero sections and landing pages, drawn with WebGL and ready for React and Next.js.",
  },
  "/docs/charts": {
    title: "React charts for shadcn/ui: 17 chart types",
    text: "Animated React charts for dashboards: line, area, bar, pie, Sankey, candlestick, heatmap, radar, and more, with tooltips and light and dark themes.",
  },

  "/docs/backgrounds/light-speed": {
    title: "Light speed background for React, three.js",
    text: "A warp-speed tunnel of glowing light streaks for hero sections, drawn with three.js and bloom, as a React component for shadcn/ui projects.",
  },

  "/docs/charts/area-chart": {
    title: "React Area Chart for shadcn/ui",
    text: "An animated React area chart in TypeScript, with gradient fills, tooltips, hover, and brush zoom, themed with your shadcn/ui colors.",
  },
  "/docs/charts/bar-chart": {
    title: "React Bar Chart: stacked, grouped, horizontal",
    text: "An animated React bar chart for shadcn/ui, with stacked, grouped, and horizontal bars, spring animations, and tooltips.",
  },
  "/docs/charts/candlestick-chart": {
    title: "React Candlestick Chart (OHLC) for shadcn/ui",
    text: "A React candlestick chart for stock and crypto prices: OHLC data, gradients, patterns, tooltips, and hover, in TypeScript.",
  },
  "/docs/charts/choropleth-chart": {
    title: "React Choropleth Map Chart for shadcn/ui",
    text: "A React choropleth map that colors regions by value, with tooltips, zoom controls, and patterns, for shadcn/ui dashboards.",
  },
  "/docs/charts/composed-chart": {
    title: "React Composed Chart: bars, lines, and areas",
    text: "Mix bars, lines, and areas on one time axis in React. A composed chart for shadcn/ui dashboards, with tooltips and hover.",
  },
  "/docs/charts/funnel-chart": {
    title: "React Funnel Chart for shadcn/ui",
    text: "An animated React funnel chart for sales and conversion steps, with halo rings, hover, and a staggered entrance.",
  },
  "/docs/charts/gauge-chart": {
    title: "React Gauge Chart: radial and linear",
    text: "A React gauge chart for shadcn/ui, radial or linear, with notches, a center label, gradients, and responsive sizing.",
  },
  "/docs/charts/heatmap-chart": {
    title: "React Heatmap Chart, contribution calendar",
    text: "A React contribution heatmap for shadcn/ui, with animated cells, your own level colors and patterns, and an interactive legend.",
  },
  "/docs/charts/line-chart": {
    title: "React Line Chart for shadcn/ui",
    text: "An animated React line chart in TypeScript, with tooltips, markers, and hover, themed with your shadcn/ui colors.",
  },
  "/docs/charts/live-line-chart": {
    title: "React Live Line Chart for real-time data",
    text: "A real-time React line chart for streaming data, with smooth scrolling, a crosshair, and animated axes, for shadcn/ui dashboards.",
  },
  "/docs/charts/pie-chart": {
    title: "React Pie Chart and Donut Chart for shadcn/ui",
    text: "An animated React pie and donut chart, with hover, patterns, gradients, a center label, and an interactive legend.",
  },
  "/docs/charts/profit-loss-line": {
    title: "React Profit and Loss Line Chart",
    text: "A React line that turns one color for profit and another for loss around a zero baseline, for finance dashboards built with shadcn/ui.",
  },
  "/docs/charts/radar-chart": {
    title: "React Radar Chart for shadcn/ui",
    text: "A multi-series React radar chart with animated polygons, hover, and your own metrics, for comparing products, teams, or skills.",
  },
  "/docs/charts/ring-chart": {
    title: "React Ring Chart, radial progress rings",
    text: "A multi-ring React progress chart for shadcn/ui, with animated arcs, hover, a center label, and a legend.",
  },
  "/docs/charts/sankey-chart": {
    title: "React Sankey Diagram in TypeScript",
    text: "Draw an interactive Sankey diagram in React and TypeScript: animated links, gradients, tooltips, and d3-sankey data, for Next.js and shadcn/ui.",
  },
  "/docs/charts/scatter-chart": {
    title: "React Scatter Chart for time series",
    text: "A React scatter chart for shadcn/ui, with points over time, offset rings, dimming on hover, and an animated entrance.",
  },
  "/docs/charts/sunburst-chart": {
    title: "React Sunburst Chart with drill-down zoom",
    text: "A React sunburst chart for hierarchical data, with drill-down zoom, animated segments, breadcrumbs, and a synced legend.",
  },

  "/docs/cortex/ascii-reveal": {
    title: "ASCII text reveal animation for React",
    text: "A React loader that decodes text, images, and cards into place through a grid of characters, with glyph skeletons while data loads.",
  },
  "/docs/cortex/command-search": {
    title: "Animated command search for React",
    text: "A React command palette that types queries and filters grouped results live, with keyboard navigation, for shadcn/ui projects.",
  },
  "/docs/cortex/context-window": {
    title: "LLM context window visualization for React",
    text: "Show what fills an LLM's context window: system prompt, tools, memory, documents, and chat on a ruled tape that compacts when it is full.",
  },
  "/docs/cortex/fan-out-diagram": {
    title: "Fan-out diagram: animated React component",
    text: "An animated architecture diagram for React: one source feeds a hub that fans out to many nodes, each with a live status.",
  },
  "/docs/cortex/faq-tabs-card": {
    title: "FAQ section with tabs and accordion, React",
    text: "A tabbed FAQ card for React and shadcn/ui, with animated accordion answers and a support footer.",
  },
  "/docs/cortex/gooey-nav": {
    title: "Gooey Nav: liquid navigation for React",
    text: "A React navigation bar with a filled pill that flows to the link you choose like a drop of liquid, for shadcn/ui and Tailwind CSS.",
  },
  "/docs/cortex/lanyard-3d": {
    title: "3D lanyard badge for React, three.js",
    text: "A 3D ID badge on a strap for React. Drag it and it swings and twists, click it to flip it over. Drawn with three.js, no physics engine.",
  },
  "/docs/cortex/lanyard-badge": {
    title: "Lanyard ID badge for React, draggable",
    text: "An ID badge hanging from a strap, as a React component. Drag it and it swings back on a simulated rope, click it to flip it over.",
  },
  "/docs/cortex/line-nav": {
    title: "Line Nav: vertical navigation for React",
    text: "Vertical navigation for React with a line marker that grows on hover and on the active link, for docs, portfolios, and sidebars.",
  },
  "/docs/cortex/logos-carousel": {
    title: "Animated logo carousel for React",
    text: "A React logo carousel that changes customer logos column by column in a staggered wave, for landing pages built with shadcn/ui.",
  },
  "/docs/cortex/marquee": {
    title: "React marquee component for shadcn/ui",
    text: "An infinite scrolling marquee for React that shows text, images, or videos, for logo rows and testimonials in shadcn/ui projects.",
  },
  "/docs/cortex/matrix-trail": {
    title: "Matrix rain mouse trail for React",
    text: "A React background of glyphs with thin lines raining down. Move the pointer and the glyphs behind it light up, scramble, and fade.",
  },
  "/docs/cortex/model-router": {
    title: "AI model router diagram for React",
    text: "An animated React diagram of prompts reaching a router that picks a model for each, with traffic share and response times counting up.",
  },
  "/docs/cortex/number-ticker": {
    title: "Animated number ticker for React",
    text: "A React number ticker that rolls each digit up to its value, with stagger, padding, and blur, for stats and pricing sections.",
  },
  "/docs/cortex/payout-split": {
    title: "Payment split diagram for React, animated",
    text: "An animated React diagram that splits each card payment between the seller, the platform, processing, and tax as it settles.",
  },
  "/docs/cortex/perspective-marquee": {
    title: "3D perspective image marquee for React",
    text: "A tilted wall of images that scrolls forever in alternating columns, as a React component for hero sections and galleries.",
  },
  "/docs/cortex/pixel-prompt-button": {
    title: "Pixel copy prompt button for React",
    text: "A React button made of tiny pixels that light up around the pointer, twinkle while a prompt is written, then copy it to the clipboard.",
  },
  "/docs/cortex/release-line": {
    title: "Release pipeline diagram for React",
    text: "A release pipeline drawn as a transit map in React: a train carries the commit hash from stop to stop until it is live.",
  },
  "/docs/cortex/service-map": {
    title: "Service map diagram for React",
    text: "An animated service map for React: a root service and the ones it calls, as cards with status badges and metrics joined by lines.",
  },
  "/docs/cortex/spend-flow": {
    title: "Cloud spend flow diagram for React",
    text: "An animated React diagram that prices every call and rolls it up to a service, its environment, and its project budget.",
  },
  "/docs/cortex/sphere-menu": {
    title: "3D sphere image menu for React",
    text: "A sphere of image tiles you can spin in any direction, as a React menu. The nearest tile turns to face you and its link appears.",
  },
  "/docs/cortex/theme-toggle-effect": {
    title: "Theme toggle animation for React, dark mode",
    text: "Animated transitions between light and dark themes for React and Next.js, built on the View Transitions API, with several effects to pick from.",
  },
  "/docs/cortex/threat-shield": {
    title: "Request threat scoring diagram for React",
    text: "An animated React diagram for security products: requests reach a shield that scores each one as allowed, challenged, or blocked.",
  },
  "/docs/cortex/usage-receipt": {
    title: "Animated receipt component for React",
    text: "A thermal receipt that prints line by line in React, with dotted leaders, a subtotal, tax, a total that counts up, and a barcode.",
  },
  "/docs/cortex/work-experience": {
    title: "Work experience section for React portfolios",
    text: "A React work experience list for portfolios and resumes, with company logos, roles, dates, and details that open.",
  },

  "/docs/utility/axis": {
    title: "Chart axis components for React",
    text: "X and Y axis components for React line and area charts, with date labels and value labels, for shadcn/ui.",
  },
  "/docs/utility/axis/x-axis": {
    title: "X axis with date labels for React charts",
    text: "Date labels for the horizontal axis of React line and area charts, with every prop and a live example.",
  },
  "/docs/utility/axis/y-axis": {
    title: "Y axis with value labels for React charts",
    text: "Value labels for the vertical axis of React line and area charts, with every prop and a live example.",
  },
  "/docs/utility/background": {
    title: "Chart background patterns for React",
    text: "Fill a chart's plot area with a pattern when grid lines are hidden, with presets, an edge fade, and an enter animation.",
  },
  "/docs/utility/brush": {
    title: "Chart brush for React: zoom a time range",
    text: "A brush for React area and line charts: drag two handles on a small strip to zoom the main chart to a time range.",
  },
  "/docs/utility/custom-indicator": {
    title: "Custom chart tooltip indicators for React",
    text: "Build your own tooltip indicator for React charts with the useChart hook, step by step, with code to copy.",
  },
  "/docs/utility/grid": {
    title: "Chart grid lines for React",
    text: "Horizontal and vertical grid lines for React charts, with an edge fade, hidden edge lines, and dashed styles.",
  },
  "/docs/utility/legend": {
    title: "Chart legend component for React",
    text: "A composable legend for React charts, with markers, progress bars, values, and layouts you can change.",
  },
  "/docs/utility/projection-line": {
    title: "Forecast line for React charts",
    text: "Extend a React line chart past its last data point with a dashed forecast, a gradient, and a horizon marker.",
  },
  "/docs/utility/reference-area": {
    title: "Reference area and threshold band for React",
    text: "Shade a target range or a threshold on a React chart, with a solid or pattern fill, dashed edges, and colored axis ticks.",
  },
  "/docs/utility/tooltip": {
    title: "Chart tooltip component for React",
    text: "An interactive tooltip for React charts, with a crosshair, dots, a date label, and content you can replace.",
  },
  "/docs/utility/use-chart": {
    title: "useChart hook for custom React charts",
    text: "Read a chart's scales, size, data, and hover state in React to build your own chart parts with the useChart hook.",
  },
};

export function docsSearch(url: string): DocsSearch | undefined {
  return DOCS_SEARCH[url];
}
