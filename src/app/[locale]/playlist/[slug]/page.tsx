import { notFound } from "next/navigation";
import { AdSlot, CustomMDX, ScrollToHash } from "@/components";
import {
  Schema,
  Column,
  Heading,
  HeadingNav,
  Icon,
  Row,
  Tag,
  Text,
  SmartLink,
  Line,
} from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { getI18n, resolveLocale } from "@/i18n/server";
import { localizedPath } from "@/i18n/config";
import { pageMetadata } from "@/i18n/seo";
import { getAllPostParams, getPost, getPostLocales } from "@/utils/utils";
import { Metadata } from "next";
import React from "react";
import { Posts } from "@/components/playlist/Posts";
import { BidoPlayer } from "@/components/playlist/BidoPlayer";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostParams("playlist");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const { locale, content } = getI18n(resolveLocale(rawLocale));
  const post = getPost("playlist", locale, slug);

  if (!post) return {};

  const metadata = pageMetadata({
    locale,
    path: `${content.playlist.path}/${post.slug}`,
    title: post.metadata.title,
    description: post.metadata.summary,
    image:
      post.metadata.image ||
      `/api/og/generate?title=${encodeURIComponent(post.metadata.title)}`,
    available: getPostLocales("playlist", post.slug),
  });

  // Unreviewed drafts stay out of search results until the "draft" line is removed
  return post.metadata.draft ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export default async function PlaylistProgram({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const { locale, t, content } = getI18n(resolveLocale(rawLocale));
  const { about, person, playlist } = content;
  const post = getPost("playlist", locale, slug);

  if (!post) {
    notFound();
  }

  const { title, summary, businessType, mood, bidoEmbed, draft } = post.metadata;

  return (
    <Row fillWidth>
      <Row maxWidth={12} m={{ hide: true }} />
      <Row fillWidth horizontal="center">
        <Column as="section" maxWidth="m" horizontal="center" gap="l" paddingTop="24">
          <Schema
            as="webPage"
            baseURL={baseURL}
            path={localizedPath(locale, `${playlist.path}/${post.slug}`)}
            title={title}
            description={summary}
            image={post.metadata.image || `/api/og/generate?title=${encodeURIComponent(title)}`}
            author={{
              name: person.name,
              url: `${baseURL}${localizedPath(locale, about.path)}`,
              image: `${baseURL}${person.avatar}`,
            }}
          />
          <Column maxWidth="s" gap="16" horizontal="center" align="center">
            <SmartLink href={localizedPath(locale, playlist.path)}>
              <Text variant="label-strong-m">{playlist.label}</Text>
            </SmartLink>
            <Heading variant="display-strong-m">{title}</Heading>
            {summary && (
              <Text variant="body-default-l" onBackground="neutral-weak" wrap="balance">
                {summary}
              </Text>
            )}
            {(businessType || mood) && (
              <Row gap="8" wrap horizontal="center">
                {businessType && (
                  <Tag size="l">
                    {t.playlist.businessType}: {businessType}
                  </Tag>
                )}
                {mood && (
                  <Tag size="l">
                    {t.playlist.mood}: {mood}
                  </Tag>
                )}
              </Row>
            )}
          </Column>
          {draft && (
            <Row
              fillWidth
              maxWidth="s"
              padding="12"
              gap="8"
              radius="m"
              border="warning-alpha-medium"
              background="warning-alpha-weak"
              vertical="center"
              horizontal="center"
            >
              <Text variant="label-strong-s" onBackground="warning-strong">
                {t.playlist.draftNotice}
              </Text>
            </Row>
          )}
          {/* The player sits at the top, far from the ad that goes after the text (phase 3) */}
          <Column fillWidth maxWidth="s">
            <BidoPlayer bidoEmbed={bidoEmbed} title={title} />
          </Column>
          <Column as="article" maxWidth="s">
            <CustomMDX source={post.content} />
            {/* After the text and far from the player, which sits at the top of the page */}
            <AdSlot placement="playlistProgram" marginBottom="16" />
          </Column>
          <Column fillWidth gap="40" horizontal="center" marginTop="40">
            <Line maxWidth="40" />
            <Heading as="h2" variant="heading-strong-xl" marginBottom="24">
              {t.playlist.recentPlaylists}
            </Heading>
            <Posts
              locale={locale}
              exclude={[post.slug]}
              range={[1, 2]}
              columns="2"
              direction="column"
            />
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
