import type { Metadata } from "next";
import { pageMetadata, shareImageFromCms } from "@/lib/share-metadata";
import { PageHero } from "@/components/sections/page-hero";
import { TeamRow } from "@/components/sections/team-row";
import { getTeamLanding } from "@/lib/landing-page";
import { getPeople } from "@/lib/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const landing = await getTeamLanding();
  const slide = landing.slides[0];
  return pageMetadata({
    title: "Zespół",
    description: landing.lead,
    path: "/zespol",
    image: shareImageFromCms(slide?.image, slide?.alt),
  });
}
export const revalidate = 60;

export default async function TeamPage() {
  const [people, landing] = await Promise.all([getPeople(), getTeamLanding()]);

  return (
    <>
      <PageHero
        title={landing.title}
        titleLanguage={landing.titleLanguage}
        lead={landing.lead}
        textAlign={landing.textAlign}
        ctaLabel={landing.ctaLabel}
        ctaHref={landing.ctaHref}
        slides={landing.slides}
        parent={{ href: "/fundacja", label: "O fundacji" }}
      />
      <TeamRow people={people} />
    </>
  );
}
