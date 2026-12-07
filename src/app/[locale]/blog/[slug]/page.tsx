import { notFound } from "next/navigation";
import { AdSlot, CustomMDX, ScrollToHash } from "@/components";
import { splitAfterParagraph } from "@/utils/splitContent";
import {
  Schema,
  Column,
  Heading,
  HeadingNav,
  Icon,
  Row,
  Text,
  SmartLink,
  Avatar,
  Media,
  Line,
} from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { getI18n, resolveLocale } from "@/i18n/server";
import { localizedPath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { formatDate } from "@/utils/formatDate";
import { getAllPostParams, getPost, getPostLocales } from "@/utils/utils";
import { Metadata } from "next";
import React from "react";
import { Posts } from "@/components/blog/Posts";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Every (locale, slug) pair is generated at build time; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostParams("blog");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const { locale, content } = getI18n(resolveLocale(rawLocale));
  const post = getPost("blog", locale, slug);

  if (!post) return {};

  return pageMetadata({
    locale,
    path: `${content.blog.path}/${post.slug}`,
    title: post.metadata.title,
    description: post.metadata.summary,
    image:
      post.metadata.image ||
      `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`,
    type: "article",
    publishedTime: post.metadata.publishedAt,
    available: getPostLocales("blog", post.slug),
  });
}

export default async function Blog({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const { locale, t, content } = getI18n(resolveLocale(rawLocale));
  const { about, person, blog } = content;
  const post = getPost("blog", locale, slug);

  if (!post) {
    notFound();
  }

  // First ad after the third paragraph, only if enough text follows it
  const [beforeAd, afterAd] = splitAfterParagraph(post.content, 3);

  const avatars =
    post.metadata.team?.map((person) => ({
      src: person.avatar,
    })) || [];

  return (
    <Row fillWidth>
      <Row maxWidth={12} m={{ hide: true }} />
      <Row fillWidth horizontal="center">
        <Column as="section" maxWidth="m" horizontal="center" gap="l" paddingTop="24">
          <Schema
            as="blogPosting"
            baseURL={baseURL}
            path={localizedPath(locale, `${blog.path}/${post.slug}`)}
            title={post.metadata.title}
            description={post.metadata.summary}
            datePublished={post.metadata.publishedAt}
            dateModified={post.metadata.publishedAt}
            image={
              post.metadata.image ||
              `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`
            }
            author={{
              name: person.name,
              url: `${baseURL}${localizedPath(locale, about.path)}`,
              image: `${baseURL}${person.avatar}`,
            }}
          />
          <Column maxWidth="s" gap="16" horizontal="center" align="center">
            <SmartLink href={localizedPath(locale, blog.path)}>
              <Text variant="label-strong-m">{blog.label}</Text>
            </SmartLink>
            <Text variant="body-default-xs" onBackground="neutral-weak" marginBottom="12">
              {post.metadata.publishedAt && formatDate(post.metadata.publishedAt, false, locale)}
            </Text>
            <Heading variant="display-strong-m">{post.metadata.title}</Heading>
          </Column>
          <Row marginBottom="32" horizontal="center">
            <Row gap="16" vertical="center">
              <Avatar size="s" src={person.avatar} />
              <Text variant="label-default-m" onBackground="brand-weak">
                {person.name}
              </Text>
            </Row>
          </Row>
          {post.metadata.image && (
            <Media
              src={post.metadata.image}
              alt={post.metadata.title}
              aspectRatio="16/9"
              priority
              sizes="(min-width: 768px) 100vw, 768px"
              border="neutral-alpha-weak"
              radius="l"
              marginTop="12"
              marginBottom="8"
            />
          )}
          <Column as="article" maxWidth="s">
            <CustomMDX source={beforeAd} />
            {afterAd && (
              <>
                <AdSlot placement="blogInline" />
                <CustomMDX source={afterAd} />
              </>
            )}
            <AdSlot placement="blogEnd" marginBottom="16" />
          </Column>
          <Column fillWidth gap="40" horizontal="center" marginTop="40">
            <Line maxWidth="40" />
            <Heading as="h2" variant="heading-strong-xl" marginBottom="24">
              {t.blog.recentPosts}
            </Heading>
            <Posts locale={locale} exclude={[post.slug]} range={[1, 2]} columns="2" thumbnail direction="column" />
          </Column>
          <ScrollToHash />
        </Column>
      </Row>
      <Column
        maxWidth={12}
        paddingLeft="40"
        fitHeight
        position="sticky"
        top="80"
        gap="16"
        m={{ hide: true }}
      >
        <Row
          gap="12"
          paddingLeft="2"
          vertical="center"
          onBackground="neutral-medium"
          textVariant="label-default-s"
        >
          <Icon name="document" size="xs" />
          {t.blog.onThisPage}
        </Row>
        <HeadingNav fitHeight />
      </Column>
    </Row>
  );
}
