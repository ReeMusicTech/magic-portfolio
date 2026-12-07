import { getPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";
import { ProjectCard } from "@/components";
import { localizedPath, type Locale } from "@/i18n/config";
import { featuredHref } from "@/resources/locales/shared";

interface ProjectsProps {
  locale: Locale;
  range?: [number, number?];
  exclude?: string[];
}

export function Projects({ locale, range, exclude }: ProjectsProps) {
  let allProjects = getPosts("work", locale);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  // The featured project (the one the Home badge links to) always goes first; the rest by date
  const featuredSlug = featuredHref.split("/").pop();
  const sortedProjects = allProjects.sort((a, b) => {
    if (a.slug === featuredSlug) return -1;
    if (b.slug === featuredSlug) return 1;
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={localizedPath(locale, `/work/${post.slug}`)}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
        />
      ))}
    </Column>
  );
}
