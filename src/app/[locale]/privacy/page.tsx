import { notFound } from "next/navigation";
import { Column, Heading, Schema, Text } from "@once-ui-system/core";
import { CustomMDX } from "@/components";
import { baseURL } from "@/resources";
import { localizedPath } from "@/i18n/config";
import { getI18nFromParams } from "@/i18n/server";
import { pageMetadata } from "@/i18n/seo";
import { formatDate } from "@/utils/formatDate";
import { getPost, getPostLocales } from "@/utils/utils";

type Props = { params: Promise<{ locale: string }> };

const PATH = "/privacy";

export async function generateMetadata({ params }: Props) {
  const { locale } = await getI18nFromParams(params);
  const page = getPost("legal", locale, "privacy");
  if (!page) return {};
  return pageMetadata({
    locale,
    path: PATH,
    title: page.metadata.title,
    description: page.metadata.summary,
    available: getPostLocales("legal", "privacy"),
  });
}

export default async function Privacy({ params }: Props) {
  const { locale, t, content } = await getI18nFromParams(params);
  const page = getPost("legal", locale, "privacy");
  if (!page) notFound();

  return (
    <Column maxWidth="s" gap="l" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={localizedPath(locale, PATH)}
        title={page.metadata.title}
        description={page.metadata.summary}
        author={{
          name: content.person.name,
          url: `${baseURL}${localizedPath(locale, content.about.path)}`,
          image: `${baseURL}${content.person.avatar}`,
        }}
      />
      <Column gap="8">
        <Heading as="h1" variant="display-strong-s">
          {page.metadata.title}
        </Heading>
        <Text variant="body-default-s" onBackground="neutral-weak">
          {t.footer.lastUpdated}: {formatDate(page.metadata.publishedAt, false, locale)}
        </Text>
      </Column>
      <Column as="article" fillWidth>
        <CustomMDX source={page.content} />
      </Column>
    </Column>
  );
}
