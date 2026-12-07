import { Column, Heading, Schema } from "@once-ui-system/core";
import { Mailchimp } from "@/components";
import { Posts } from "@/components/blog/Posts";
import { baseURL } from "@/resources";
import { getI18nFromParams } from "@/i18n/server";
import { localizedPath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, content } = await getI18nFromParams(params);
  const { blog } = content;
  return pageMetadata({
    locale,
    path: blog.path,
    title: blog.title,
    description: blog.description,
    image: `/api/og/generate?title=${encodeURIComponent(blog.title)}`,
  });
}

export default async function Blog({ params }: Props) {
  const { locale, t, content } = await getI18nFromParams(params);
  const { blog, person } = content;

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={blog.title}
        description={blog.description}
        path={localizedPath(locale, blog.path)}
        image={`/api/og/generate?title=${encodeURIComponent(blog.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${localizedPath(locale, blog.path)}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" marginLeft="24">
        {blog.title}
      </Heading>
      <Column fillWidth flex={1} gap="40">
        <Posts locale={locale} range={[1, 1]} thumbnail />
        <Posts locale={locale} range={[2, 3]} columns="2" thumbnail direction="column" />
        <Mailchimp marginBottom="l" />
        <Heading as="h2" variant="heading-strong-xl" marginLeft="l">
          {t.blog.earlierPosts}
        </Heading>
        <Posts locale={locale} range={[4]} columns="2" />
      </Column>
    </Column>
  );
}
