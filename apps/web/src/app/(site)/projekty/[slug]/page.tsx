import type { Metadata } from "next";
import { pageMetadata, shareImageFromCms } from "@/lib/share-metadata";
import { notFound, permanentRedirect } from "next/navigation";
import { ProjectArticle } from "@/components/project-article";
import {
  getPageBySlug,
  getProjectBySlug,
  getProjectSlugs,
} from "@/lib/sanity/fetch";
import { projectPath, publicPathForPage } from "@/lib/routes";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.filter(Boolean).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Projekt" };
  const hero = project.heroImages?.[0];
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: projectPath(project.slug),
    image:
      shareImageFromCms(project.cover, project.cover?.alt) ??
      shareImageFromCms(hero, hero?.alt),
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  const project = await getProjectBySlug(slug);
  if (project) return <ProjectArticle project={project} />;

  const page = await getPageBySlug(slug);
  if (page) permanentRedirect(publicPathForPage(page));

  notFound();
}
