import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/sanity/fetch";
import {
  shareDescription,
  shareImageFromCms,
  shareTags,
} from "@/lib/share-metadata";
import { ContentModules } from "@/components/sections/content-modules";
import { Hero } from "@/components/sections/hero";
import { getResolvedSite } from "@/lib/site";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const [site, settings] = await Promise.all([
    getResolvedSite(),
    getSiteSettings(),
  ]);
  const description = shareDescription(site.tagline, site.hero.lead);
  return {
    // Absolute: the layout template would otherwise repeat the site name.
    title: { absolute: site.title },
    ...(description ? { description } : {}),
    alternates: { canonical: "/" },
    ...shareTags({
      settings,
      title: site.title,
      description,
      path: "/",
      image: shareImageFromCms(settings?.branding?.shareImage) ??
        shareImageFromCms(site.hero.slides[0]?.image, site.hero.slides[0]?.alt),
    }),
  };
}

export default async function HomePage() {
  const site = await getResolvedSite();

  return (
    <div data-home="">
      <Hero hero={site.hero} />
      <ContentModules sections={site.homepage.sections} variant="home" />
    </div>
  );
}
