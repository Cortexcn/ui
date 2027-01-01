import { JsonLd } from "@/components/seo/json-ld";
import { WhatsNewFeed } from "@/components/whats-new/whats-new-feed";
import { WhatsNewHero } from "@/components/whats-new/whats-new-hero";
import { HOME_CRUMB, pageJsonLd, pageMetadata } from "@/lib/seo";
import {
  shipCalendar,
  WHATS_NEW_URL,
  whatsNewDays,
  whatsNewStats,
} from "@/lib/whats-new";

const TITLE = "What's new: components, blocks, and templates";

const DESCRIPTION =
  "New Cortexcn components, blocks, and templates for shadcn/ui and Next.js, grouped by the day they shipped, newest first.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: WHATS_NEW_URL,
});

export default function WhatsNewPage() {
  const days = whatsNewDays();
  const stats = whatsNewStats();
  const calendar = shipCalendar();

  return (
    <main className="flex flex-col">
      <JsonLd
        data={pageJsonLd({
          name: TITLE,
          description: DESCRIPTION,
          crumbs: [HOME_CRUMB, { name: "What's new", path: WHATS_NEW_URL }],
        })}
      />
      <WhatsNewHero calendar={calendar} stats={stats} />
      <WhatsNewFeed days={days} />
    </main>
  );
}
