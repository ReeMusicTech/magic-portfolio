"use client";

import { Card, Column, Row, Tag, Text } from "@once-ui-system/core";
import { useLocale } from "@/i18n/LocaleProvider";

export interface ProgramSummary {
  slug: string;
  title: string;
  summary: string;
  businessType?: string;
  mood?: string;
}

interface MusicCardProps {
  program: ProgramSummary;
  href: string;
  size?: "large" | "medium";
}

/** Card for a Bido program. Links to its own page on this site. */
export default function MusicCard({ program, href, size = "medium" }: MusicCardProps) {
  const { t } = useLocale();

  return (
    <Card
      fillWidth
      href={href}
      transition="micro-medium"
      border="neutral-alpha-weak"
      background="transparent"
      padding="4"
      radius="l-4"
      direction="column"
    >
      <Column fillWidth paddingY="24" paddingX="l" gap="16">
        {(program.businessType || program.mood) && (
          <Row gap="8" wrap>
            {program.businessType && <Tag size="s">{program.businessType}</Tag>}
            {program.mood && (
              <Tag size="s" variant="neutral">
                {program.mood}
              </Tag>
            )}
          </Row>
        )}
        <Text variant={size === "large" ? "heading-strong-xl" : "heading-strong-l"} wrap="balance">
          {program.title}
        </Text>
        {program.summary && (
          <Text variant="body-default-s" onBackground="neutral-weak" style={{ lineHeight: "1.4" }}>
            {program.summary}
          </Text>
        )}
        <Text variant="label-strong-s" onBackground="brand-weak">
          {t.playlist.viewProgram} →
        </Text>
      </Column>
    </Card>
  );
}
