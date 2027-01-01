import { JsonLd } from "@/components/seo/json-ld";
import { ChangelogHero } from "@/components/ui-home/changelog-hero";
import { ChangelogTimeline } from "@/components/ui-home/changelog-timeline";
import { HOME_CRUMB, pageJsonLd, pageMetadata } from "@/lib/seo";

const TITLE = "Changelog: new shadcn/ui components and blocks";

const DESCRIPTION =
  "Every Cortexcn release, newest first: new components, blocks, and fixes, with a link to everything that shipped.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/changelog",
});

export default function ChangelogPage() {
  return (
    <main className="flex flex-col">
      <JsonLd
        data={pageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          crumbs: [HOME_CRUMB, { name: "Changelog", path: "/changelog" }],
        })}
      />
      <ChangelogHero />
      <ChangelogTimeline />
    </main>
  );
}
