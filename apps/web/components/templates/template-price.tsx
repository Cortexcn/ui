"use client";

import { type ReactNode, useSyncExternalStore } from "react";

import { formatPrice, isSaleOn, SALE } from "@/lib/template-sale";
import { cn } from "@/lib/utils";

const never = () => () => undefined;
const SALE_ON_AT_BUILD = isSaleOn();

/**
 * Whether the sale is on for the person looking. Pages are built ahead of
 * time, so the browser checks the date again.
 */
export function useSaleOn() {
  return useSyncExternalStore(
    never,
    () => isSaleOn(),
    () => SALE_ON_AT_BUILD,
  );
}

/** One thing during the sale, and another before and after it. */
export function DuringSale({
  children,
  otherwise = null,
}: {
  children: ReactNode;
  otherwise?: ReactNode;
}) {
  return useSaleOn() ? children : otherwise;
}

/** A price, with the regular one struck through while the sale is on. */
export function TemplatePrice({
  price,
  sale,
  className,
}: {
  price: number;
  sale?: number;
  className?: string;
}) {
  const on = useSaleOn() && sale !== undefined;
  return (
    <span className={cn("whitespace-nowrap", className)}>
      {on ? (
        <s className="mr-1.5 font-normal text-muted-foreground">
          <span className="sr-only">Regular price </span>
          {formatPrice(price)}
        </s>
      ) : null}
      {on ? <span className="sr-only">{SALE.name} </span> : null}
      {formatPrice(on ? sale : price)}
    </span>
  );
}

/** "Buy for $209.30" during the sale, "Buy for $299" otherwise. */
export function BuyPrice({ price, sale }: { price: number; sale?: number }) {
  const on = useSaleOn() && sale !== undefined;
  return <>Buy for {formatPrice(on ? sale : price)}</>;
}
