import type { Metadata } from "next";
import { pageMetadata, shareImageFromCms } from "@/lib/share-metadata";
import { BlobRow } from "@/components/sections/blob-row";
import { ContentModules } from "@/components/sections/content-modules";
import { PageHero } from "@/components/sections/page-hero";
import { DotBand } from "@/components/visual/dot-band";
import {
  PROJECTS_ARCHIVE_ANCHOR,
  publicPathForProjectSlug,
} from "@/lib/routes";
import { getProjects } from "@/lib/sanity/fetch";
import type { ProjectListItem } from "@/lib/sanity/types";
import { getProjectsLanding } from "@/lib/landing-page";

export async function generateMetadata(): Promise<Metadata> {
  const landing = await getProjectsLanding();
  const slide = landing.slides[0];
  return pageMetadata({
    title: "Projekty",
    description: landing.lead,
    path: "/projekty",
    image: shareImageFromCms(slide?.image, slide?.alt),
  });
}
export const revalidate = 60;

function isActive(project: ProjectListItem) {
  return Boolean(project.featured) || project.status === "active";
}

function projectToRow(project: ProjectListItem) {
  return {
    title: project.title,
    titleLanguage: project.titleLanguage,
    lead: project.summary,
    href: publicPathForProjectSlug(project.slug),
    id: project.slug,
  };
}

export default async function ProjectsPage() {
  const [projects, landing] = await Promise.all([
    getProjects(),
    getProjectsLanding(),
  ]);
  const active = projects.filter(isActive);
  const archive = projects.filter((project) => !isActive(project));
  const { czytelnia } = landing;
  const activeItems = [
    ...active.map(projectToRow),
    ...(czytelnia
      ? [
          {
            title: czytelnia.title,
            lead: czytelnia.lead,
            href: czytelnia.href,
            ctaLabel: czytelnia.ctaLabel,
          },
        ]
      : []),
  ];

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
      />
      {landing.sections.length > 0 ? (
        <ContentModules
          sections={landing.sections}
          variant="page"
          anchorTiles
          listingTypography
        />
      ) : (
        <BlobRow
          width="wide"
          items={activeItems}
          listingTypography
          emptyMessage="Brak aktywnych projektów w CMS."
        />
      )}
      <DotBand />
      <BlobRow
        heading="Zakończone projekty"
        headingId={PROJECTS_ARCHIVE_ANCHOR}
        items={archive.map(projectToRow)}
        density="compact"
        listingTypography
        emptyMessage="Brak zakończonych projektów w CMS."
      />
    </>
  );
}
