import Image from "next/image";
import type { TemplateImage, ThemedImage } from "@/lib/site-templates";
import { cn } from "@/lib/utils";

/** The picture's props, with a blurred stand-in when it has one. */
function picture(image: TemplateImage) {
  const { src, blurDataURL } = image;
  return {
    src,
    placeholder: blurDataURL ? ("blur" as const) : ("empty" as const),
    blurDataURL,
  };
}

/**
 * The light or dark capture of a template, following the site theme. The
 * hidden one is lazy, so a visitor only downloads the one they can see.
 */
export function TemplateScreenshot({
  alt,
  className,
  image,
  sizes,
}: {
  alt: string;
  className?: string;
  image: ThemedImage;
  sizes: string;
}) {
  return (
    <>
      <Image
        alt={alt}
        className={cn("h-auto w-full dark:hidden", className)}
        {...picture(image.light)}
        height={image.light.height}
        sizes={sizes}
        width={image.light.width}
      />
      <Image
        alt={alt}
        className={cn("hidden h-auto w-full dark:block", className)}
        {...picture(image.dark)}
        height={image.dark.height}
        sizes={sizes}
        width={image.dark.width}
      />
    </>
  );
}

/**
 * `TemplateScreenshot` filling its positioned parent, cropped to one part of
 * the capture. `position` is a CSS `object-position`, such as "50% 30%" for a
 * section about a third of the way down a full-page capture.
 */
export function TemplateScreenshotCrop({
  image,
  position,
  sizes,
}: {
  image: ThemedImage;
  position: string;
  sizes: string;
}) {
  return (
    <>
      <Image
        alt=""
        className="object-cover dark:hidden"
        fill
        {...picture(image.light)}
        sizes={sizes}
        style={{ objectPosition: position }}
      />
      <Image
        alt=""
        className="hidden object-cover dark:block"
        fill
        {...picture(image.dark)}
        sizes={sizes}
        style={{ objectPosition: position }}
      />
    </>
  );
}
