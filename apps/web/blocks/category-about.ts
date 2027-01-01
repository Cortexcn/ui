/*
 * What each category page says, beyond the short line in categories.ts. Kept
 * apart from it so the gallery, which runs in the browser, does not load it.
 */

export interface CategoryAbout {
  /** The page's title in search results and its heading. */
  title: string;
  /** For search results: up to about 155 characters. */
  search: string;
  /** How to pick one, in a few sentences. */
  text: string;
}

export const CATEGORY_ABOUT: Record<string, CategoryAbout> = {
  hero: {
    title: "shadcn/ui hero sections for React",
    search:
      "React hero sections for shadcn/ui: with a dashboard preview, a video card, a photo, a newsletter form, or a tilted wall of images. Live previews.",
    text: "Pick a hero by what you have to show. Dashboard Preview puts your product in a browser frame, and Synapse has room for a video and a row of logos. Cover Photo and Studio are for one strong photo, Tilted Wall is for many pictures, and Tapestry is for artwork. Tideline does one job, which is to collect an email address.",
  },
  features: {
    title: "shadcn/ui feature sections for React",
    search:
      "React feature sections for shadcn/ui: bento grids, icon cards with a moving highlight, cards with small product mockups, and a how it works section.",
    text: "Spotlight Grid is the plain choice: six icons, six short texts. Use Bento Grid or Mixed Bento when you have photos and numbers to mix in, and Mockup Grid when a small drawing says more than an icon. Walkthrough explains a product in three steps that play by themselves, and Studio Grid suits posts, case studies, or launches.",
  },
  services: {
    title: "shadcn/ui services sections for React",
    search:
      "React services sections for agencies and studios, built for shadcn/ui: image cards beside an intro, or a numbered list with an image preview.",
    text: "Image Grid works with four to six services that each have a good picture. Preview List suits a longer list, since the names stay large and only one picture shows at a time. Image Grid links each card to a page of its own.",
  },
  galleries: {
    title: "React image galleries for shadcn/ui",
    search:
      "Animated React image galleries for shadcn/ui: a slideshow through ribbed glass, pictures that melt together on scroll, and a pile that sorts itself.",
    text: "Fluted Glass is a slideshow for a few wide pictures. Liquid Seams is a long column that reacts to how fast you scroll, so it needs a page with room. Print Pile keeps many portrait pictures in a small space until someone opens it. All three stay calm for visitors who prefer less motion.",
  },
  blog: {
    title: "shadcn/ui blog section for React",
    search:
      "A React blog section for shadcn/ui: post covers of mixed shapes in staggered columns, with categories, dates, reading times, and a summary on hover.",
    text: "Masonry Grid shows posts whose covers have different shapes without cropping them all to one size. Feed it from MDX, a CMS, or an array, and put it on a blog index or near the end of a landing page.",
  },
  "ai-assistant": {
    title: "shadcn/ui AI chat and agent components",
    search:
      "React components for AI chat and agents, built for shadcn/ui: reasoning panels, agent steps, tool calls, message queues, and integration diagrams.",
    text: "Reasoning, Chain of Thought, Shimmer, and Queue go inside a chat, and show what the model or the agent is doing while someone waits. Tool Router shows an agent calling its tools. The integration pieces are for the page around the product: a beam, an orbit, a pipeline, an event stream, and a sync status card that explain what it connects to. They take plain props and come with a sample run, so you connect them to the AI SDK or to any other stream.",
  },
  loaders: {
    title: "React loaders for shadcn/ui",
    search:
      "Free React loading animations for shadcn/ui: a dot matrix that ripples, waves, or rains, and glitch text, in sizes that fit a button or a full page.",
    text: "Dot Matrix is small enough for a button and also works on its own in the middle of a page. Glitch Text is for a screen where the word matters, such as a terminal or a game. For a plain spinner, use the Spinner component, and for content that is still loading, use Skeleton.",
  },
  "stat-cards": {
    title: "shadcn/ui stat cards and KPI cards",
    search:
      "React stat cards for shadcn/ui dashboards: a KPI with a trend badge and an area sparkline, a line sparkline, or a small map of visitors by country.",
    text: "Use the area card for a total that builds up, such as revenue, and the line card for something that goes up and down, such as active sessions. The choropleth card answers where, not how much. Three or four in a row make the top of a dashboard.",
  },
  "chart-groups": {
    title: "shadcn/ui dashboard sections with charts",
    search:
      "15 React chart sections for shadcn/ui dashboards: SaaS metrics, sales, marketing, finance, traffic, support, hiring, logistics, energy, and more.",
    text: "Each group covers one subject with the numbers people in that job check first, and four or five charts that explain them. Start with the one closest to your product, then swap the sample data for your own. Several have a switch for the period, the site, or the platform, and the numbers follow it.",
  },
  dashboards: {
    title: "shadcn/ui dashboards for React and Next.js",
    search:
      "Full React dashboard screens for shadcn/ui: an online store, a hotel front desk, vendor payouts, fundraising, and a people dashboard for teams.",
    text: "These are whole screens, with navigation, key numbers, charts, and live lists. Ledger is the general one, for orders and sales. Harbor, Treasury, Patron, and Muster are built around one job each, so look at their tables and filters even if your subject is different. If you need more than one page, see the dashboard templates.",
  },
  "bento-grids": {
    title: "shadcn/ui bento grid for React",
    search:
      "A React bento grid for shadcn/ui dashboards and landing pages: big numbers, live charts, and avatars in mixed cards sized to sit together on a screen.",
    text: "Insights mixes large numbers, charts, and people in one grid, for a product page or an overview screen. For a bento that sells features with photos and text, look at Bento Grid and Mixed Bento in the feature sections.",
  },
};
