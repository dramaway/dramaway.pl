import type { Metadata } from "next";
import { pageMetadata, shareImageFromCms } from "@/lib/share-metadata";
import { notFound } from "next/navigation";
import { LeadGallery } from "@/components/sections/lead-gallery";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/layout/section";
import { PortableBody } from "@/components/portable-body";
import { Media } from "@/components/visual/media";
import { projectEditionHeading } from "@/lib/edition-label";
import { editionPath, projectPath } from "@/lib/routes";
import {
  getProjectBySlug,
  getProjectEditionParams,
} from "@/lib/sanity/fetch";

type Props = { params: Promise<{ slug: string; edition: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getProjectEditionParams();
  return projects.flatMap((project) =>
    (project.editionSlugs ?? []).filter(Boolean).map((edition) => ({
      slug: project.slug,
      edition,
    })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, edition: editionSlug } = await params;
  const project = await getProjectBySlug(slug);
  const edition = project?.editions?.find((item) => item.slug === editionSlug);
  if (!project || !edition) return { title: "Edycja" };
  const still = edition.gallery?.find(Boolean);
  return pageMetadata({
    title: `${projectEditionHeading(project.slug, edition)} — ${project.title}`,
    description: edition.summary ?? edition.theme ?? project.summary,
    path: editionPath(slug, editionSlug),
    image:
      shareImageFromCms(still, still?.alt) ??
      shareImageFromCms(project.cover, project.cover?.alt),
  });
}

export default async function EditionPage({ params }: Props) {
  const { slug, edition: editionSlug } = await params;
  const project = await getProjectBySlug(slug);
  const edition = project?.editions?.find((item) => item.slug === editionSlug);
  if (!project || !edition) notFound();

  const gallery = (edition.gallery ?? []).filter(Boolean);
  const outcomes = edition.outcomes ?? [];
  const heading = projectEditionHeading(project.slug, edition);
  const lead = edition.summary?.trim() || null;

  return (
    <>
      <PageHero
        title={heading}
        titleLanguage={edition.titleLanguage}
        lead={lead}
        textAlign={edition.heroTextAlign}
        layout="stack"
        parent={{ href: projectPath(project.slug), label: project.title }}
      />
      {gallery.length > 0 || edition.body ? (
        <Section className="edition-follow">
          <LeadGallery images={gallery} alt={heading} />
          {edition.body ? (
            <div className="article-body">
              <PortableBody value={edition.body} />
            </div>
          ) : null}
        </Section>
      ) : null}
      {outcomes.length > 0 ? (
        <Section
          className={
            project.slug === "teatr-codzienny" ? "edition-outcomes" : undefined
          }
        >
          <div className="article-body">
            <h2 className="font-display text-h3 font-black">Rezultaty</h2>
            <ul className="mt-8 stack">
              {outcomes.map((outcome) => (
                <li key={outcome.title} className="stack-item">
                  <h3 className="font-display text-listing-title font-black">
                    {outcome.title}
                  </h3>
                  {outcome.subtitle || outcome.date ? (
                    <p className="mt-2 text-small">
                      {[outcome.subtitle, outcome.date]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  ) : null}
                  {outcome.description ? (
                    <p className="mt-4 text-body">{outcome.description}</p>
                  ) : null}
                  {outcome.image ? (
                    <Media
                      image={outcome.image}
                      alt={outcome.image.alt?.trim() || outcome.title}
                      variant="inset"
                      ratio="landscape"
                      className="mt-6"
                      sizes="(min-width: 64rem) 40vw, 100vw"
                    />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}
    </>
  );
}
