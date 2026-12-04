import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { hasHeroImage, urlFor } from "@/lib/sanity/image";
import type { SanityImage, SiteSettings } from "@/lib/sanity/types";

/**
 * Link previews (Facebook, LinkedIn, X, Messenger, WhatsApp, Slack).
 *
 * Next.js replaces `openGraph` and `twitter` as whole objects between the
 * root layout and a page, so every page that sets its own preview must
 * carry the fallback image too. That is why the fallback lives here.
 */

export const SHARE_WIDTH = 1200;
export const SHARE_HEIGHT = 630;
export const DEFAULT_SHARE_IMAGE = "/brand/share-default.jpg";
const SITE_NAME_FALLBACK = "Fundacja Drama Way";
const DESCRIPTION_MAX = 200;

type ShareImage = { url: string; width: number; height: number; alt?: string };

/** 1200×630 crop that respects the hotspot set in Studio. */
export function shareImageFromCms(
  image: SanityImage | null | undefined,
  alt?: string | null,
): ShareImage | null {
  if (!hasHeroImage(image)) return null;
  try {
    const url = urlFor(image)
      .width(SHARE_WIDTH)
      .height(SHARE_HEIGHT)
      .fit("crop")
      .url();
    return {
      url,
      width: SHARE_WIDTH,
      height: SHARE_HEIGHT,
      ...(alt?.trim() ? { alt: alt.trim() } : {}),
    };
  } catch {
    return null;
  }
}

/** CMS share image from site settings, else the built-in photo. */
export function defaultShareImage(settings: SiteSettings | null): ShareImage {
  return (
    shareImageFromCms(settings?.branding?.shareImage) ?? {
      url: DEFAULT_SHARE_IMAGE,
      width: SHARE_WIDTH,
      height: SHARE_HEIGHT,
    }
  );
}

/** One line of plain text, cut on a word boundary. */
export function shareDescription(
  ...candidates: (string | null | undefined)[]
): string | undefined {
  const text = candidates
    .map((value) => value?.replace(/\s+/g, " ").trim())
    .find(Boolean);
  if (!text) return undefined;
  if (text.length <= DESCRIPTION_MAX) return text;
  const cut = text.slice(0, DESCRIPTION_MAX);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.–—-]+$/, "")}…`;
}

export function siteNameFrom(settings: SiteSettings | null): string {
  return settings?.title?.trim() || SITE_NAME_FALLBACK;
}

/** Tags shared by the root layout and every page. */
export function shareTags(options: {
  settings: SiteSettings | null;
  title?: string;
  description?: string;
  path?: string;
  image?: ShareImage | null;
  type?: "website" | "article" | "profile";
}): Pick<Metadata, "openGraph" | "twitter"> {
  const image = options.image ?? defaultShareImage(options.settings);
  return {
    openGraph: {
      type: options.type ?? "website",
      locale: "pl_PL",
      siteName: siteNameFrom(options.settings),
      ...(options.title ? { title: options.title } : {}),
      ...(options.description ? { description: options.description } : {}),
      ...(options.path ? { url: options.path } : {}),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      ...(options.title ? { title: options.title } : {}),
      ...(options.description ? { description: options.description } : {}),
      images: [image.url],
    },
  };
}

/**
 * Page metadata with a full link preview. `title` is the bare page title;
 * the preview gets "Title — Site name", same as the browser tab.
 */
export async function pageMetadata(options: {
  title: string;
  description?: string | null;
  path: string;
  image?: ShareImage | null;
  type?: "website" | "article" | "profile";
}): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteName = siteNameFrom(settings);
  const description = shareDescription(options.description, settings?.tagline);
  return {
    title: options.title,
    ...(description ? { description } : {}),
    alternates: { canonical: options.path },
    ...shareTags({
      settings,
      title: `${options.title} — ${siteName}`,
      description,
      path: options.path,
      image: options.image,
      type: options.type,
    }),
  };
}
