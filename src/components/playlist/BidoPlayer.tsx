"use client";

import { Button, Column, Icon, Row, Text } from "@once-ui-system/core";
import { useLocale } from "@/i18n/LocaleProvider";
import { bidoUrl } from "@/resources/locales/shared";

interface BidoPlayerProps {
  /** Value of `bidoEmbed` in the program's frontmatter */
  bidoEmbed?: string;
  title: string;
}

/**
 * Bido player for a program. `bidoEmbed` is the public Bido player URL
 * (https://bido.app/embed/<slug>), rendered in an iframe with the page language.
 * While it is empty or "TODO" it shows a placeholder card with a button to Bido.
 */
export function BidoPlayer({ bidoEmbed, title }: BidoPlayerProps) {
  const { t, locale } = useLocale();
  const embed = bidoEmbed?.trim() ?? "";
  const hasEmbed = embed.startsWith("https://");

  if (hasEmbed) {
    return (
      <Column fillWidth radius="l" border="neutral-alpha-medium" overflow="hidden">
        <iframe
          src={`${embed}${embed.includes("?") ? "&" : "?"}lang=${locale}`}
          title={`${t.playlist.playerTitle}: ${title}`}
          width="100%"
          height="230"
          loading="lazy"
          allow="autoplay; encrypted-media"
          style={{ border: 0, display: "block" }}
        />
      </Column>
    );
  }

  return (
    <Column
      fillWidth
      gap="16"
      padding="32"
      radius="l"
      border="neutral-alpha-medium"
      background="neutral-alpha-weak"
      horizontal="center"
      align="center"
    >
      <Row
        width="48"
        height="48"
        radius="full"
        background="brand-alpha-weak"
        border="brand-alpha-medium"
        center
      >
        <Icon name="play" onBackground="brand-strong" />
      </Row>
      <Text variant="heading-strong-m" onBackground="neutral-strong">
        {t.playlist.playerTitle}
      </Text>
      <Text variant="body-default-s" onBackground="neutral-weak" wrap="balance">
        {t.playlist.playerPlaceholder}
      </Text>
      <Button
        href={bidoUrl}
        variant="primary"
        size="m"
        suffixIcon="arrowUpRightFromSquare"
        data-border="rounded"
      >
        {t.playlist.openInBido}
      </Button>
    </Column>
  );
}
