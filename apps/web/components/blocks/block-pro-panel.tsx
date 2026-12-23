import { ProBadge } from "@/components/docs/pro-install-panel";
import { Button } from "@/components/ui/button";
import { PRO_PRICING_PATH, proSourceHref } from "@/lib/pro";
import { PRO_LICENSE } from "@/lib/pro-licenses";
import { formatUsd } from "@/lib/service-pricing";

/**
 * Shown in a Pro block's Code tab instead of its source: what Pro costs, with
 * its buy link. License holders get a link to the block in their purchases.
 */
export function BlockProPanel({
  name,
  item,
  height,
}: {
  name: string;
  /** The registry name of the block, such as "hero-synapse-01". */
  item: string;
  height: number;
}) {
  return (
    <div
      className="flex flex-col items-center overflow-auto border-t px-4 py-10 sm:px-6"
      style={{ height }}
    >
      <div className="my-auto flex w-full max-w-4xl flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <ProBadge />
          <h3 className="text-balance font-semibold text-2xl tracking-tight">
            The code for {name} comes with Cortexcn Pro
          </h3>
          <p className="max-w-xl text-pretty text-muted-foreground text-sm leading-relaxed">
            Pay once for the source of every Pro block, chart, and website
            template, this one included.
          </p>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-col gap-4 rounded-xl border border-foreground/25 bg-card p-5 ring-1 ring-foreground/10">
          <h4 className="font-medium">{PRO_LICENSE.name}</h4>
          <div className="flex flex-col gap-1">
            <p className="flex items-baseline gap-2">
              <span className="font-semibold text-3xl tracking-tight">
                {formatUsd(PRO_LICENSE.price)}
              </span>
              {PRO_LICENSE.regularPrice ? (
                <s className="text-muted-foreground text-sm">
                  <span className="sr-only">Regular price </span>
                  {formatUsd(PRO_LICENSE.regularPrice)}
                </s>
              ) : null}
            </p>
            <p className="text-muted-foreground text-xs">
              {PRO_LICENSE.priceNote}
            </p>
          </div>
          <p className="text-pretty text-muted-foreground text-sm leading-relaxed">
            {PRO_LICENSE.summary}
          </p>
          <Button
            className="w-full"
            nativeButton={false}
            render={
              // biome-ignore lint/a11y/useAnchorContent: Base UI merges Button children into this anchor
              <a href={PRO_LICENSE.action.href} />
            }
          >
            {PRO_LICENSE.action.label}
          </Button>
        </div>

        <p className="text-center text-muted-foreground text-sm">
          <a
            className="underline underline-offset-4 transition-colors hover:text-foreground"
            href={PRO_PRICING_PATH}
          >
            See everything in Pro
          </a>
          <span aria-hidden="true"> / </span>
          <a
            className="underline underline-offset-4 transition-colors hover:text-foreground"
            href={proSourceHref(item)}
          >
            Already have a license? Open the code
          </a>
        </p>
      </div>
    </div>
  );
}
