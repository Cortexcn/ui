import { ProductNotFound } from "./product-not-found";

/*
 * Public stand-in: Cortexcn Studio's pages and components are private, so its
 * 404 page shows the product site's here. The live one is on
 * studio.cortexcn.dev.
 */
export function StudioNotFound() {
  return <ProductNotFound />;
}
