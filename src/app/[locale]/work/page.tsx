import { Column, Heading, Schema } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { getI18nFromParams } from "@/i18n/server";
import { localizedPath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { Projects } from "@/components/work/Projects";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, content } = await getI18nFromParams(params);
  const { work } = content;
  return pageMetadata({
    locale,
    path: work.path,
    title: work.title,
    description: work.description,
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
  });
}

export default async function Work({ params }: Props) {
  const { locale, content } = await getI18nFromParams(params);
  const { about, person, work } = content;

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={localizedPath(locale, work.path)}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${localizedPath(locale, about.path)}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        {work.title}
      </Heading>
      <Projects locale={locale} />
    </Column>
  );
}
