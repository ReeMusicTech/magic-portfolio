import { getPosts } from "@/utils/utils";
import { Grid } from "@once-ui-system/core";
import MusicCard from "./MusicCard";
import { localizedPath, type Locale } from "@/i18n/config";

interface PostsProps {
  locale: Locale;
  range?: [number] | [number, number];
  columns?: "1" | "2" | "3";
  direction?: "row" | "column";
  exclude?: string[];
}

/** Programs of a language, sorted by date and then by title */
export function getPrograms(locale: Locale) {
  return getPosts("playlist", locale)
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime() ||
        a.metadata.title.localeCompare(b.metadata.title),
    )
    .map((post) => ({
      slug: post.slug,
      title: post.metadata.title,
      summary: post.metadata.summary,
      businessType: post.metadata.businessType,
      mood: post.metadata.mood,
    }));
}

/** Grid of program cards, used for "other programs" at the end of each program page */
export function Posts({ locale, range, columns = "1", exclude = [] }: PostsProps) {
  const programs = getPrograms(locale).filter((program) => !exclude.includes(program.slug));
  const displayed = range
    ? programs.slice(range[0] - 1, range.length === 2 ? range[1] : programs.length)
    : programs;

  if (displayed.length === 0) return null;

  return (
    <Grid columns={columns} s={{ columns: 1 }} fillWidth marginBottom="40" gap="16">
      {displayed.map((program) => (
        <MusicCard
          key={program.slug}
          program={program}
          href={localizedPath(locale, `/playlist/${program.slug}`)}
        />
      ))}
    </Grid>
  );
}
