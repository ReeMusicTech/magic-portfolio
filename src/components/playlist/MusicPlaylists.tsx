"use client";

import { Column, Grid, Heading, Row, Text, Button } from "@once-ui-system/core";
import MusicCard, { type ProgramSummary } from "./MusicCard";
import { useLocale } from "@/i18n/LocaleProvider";
import { localizedPath } from "@/i18n/config";
import { AdSlot } from "@/components/AdSlot";

interface MusicPlaylistsProps {
  /** Programs read from src/content/playlist/<locale> */
  programs: ProgramSummary[];
  showSupport?: boolean;
}

export default function MusicPlaylists({ programs, showSupport = true }: MusicPlaylistsProps) {
  const { locale, t, content } = useLocale();
  const { playlist, playlistPage } = content;
  // The first two programs get the large cards on top, the rest go in the grid below
  const featuredPlaylists = programs.slice(0, 2);
  const regularPlaylists = programs.slice(2);
  const href = (slug: string) => localizedPath(locale, `/playlist/${slug}`);

  return (
    <Column maxWidth="m" paddingTop="24">
      {/* Header */}
      <Column gap="16" marginBottom="l" marginLeft="24">
        <Heading as="h1" variant="heading-strong-xl" onBackground="neutral-strong">
          {playlist.title}
        </Heading>
        <Text variant="body-default-m" onBackground="neutral-weak">
          {playlistPage.intro}
        </Text>
        {playlistPage.draft && (
          <Text variant="label-strong-s" onBackground="warning-strong">
            {t.playlist.draftNotice}
          </Text>
        )}
      </Column>

      <Column fillWidth flex={1} gap="40">
        {/* Featured Playlists - Top row with 2 large cards */}
        {featuredPlaylists.length > 0 && (
          <Grid columns="2" s={{ columns: "1" }} fillWidth gap="16">
            {featuredPlaylists.map((program) => (
              <MusicCard
                key={program.slug}
                program={program}
                href={href(program.slug)}
                size="large"
              />
            ))}
          </Grid>
        )}

        {/* Regular Playlists - Responsive grid */}
        {regularPlaylists.length > 0 && (
          <Grid 
            columns="2"
            s={{ columns: "1" }} 
            fillWidth 
            gap="16"
          >
            {regularPlaylists.map((program) => (
              <MusicCard
                key={program.slug}
                program={program}
                href={href(program.slug)}
                size="medium"
              />
            ))}
          </Grid>
        )}

        {/* Between the grid and the donations section, never next to the donate button */}
        <AdSlot placement="playlistIndex" marginTop="16" marginBottom="16" />

        {/* Support Section */}
        {showSupport && (
          <Column 
            fillWidth 
            gap="16" 
            paddingTop="40" 
            paddingBottom="40"
            paddingX="24"
            style={{
              textAlign: "center",
              borderTop: "1px solid var(--neutral-border-weak)",
            }}
          >
            <Text variant="heading-strong-l" onBackground="neutral-strong">
              {playlistPage.supportTitle}
            </Text>
            <Column gap="8" style={{ maxWidth: "600px", margin: "0 auto" }}>
              <Text variant="body-default-m" onBackground="neutral-weak">
                {playlistPage.supportDescription}
              </Text>
              <Text variant="body-default-s" onBackground="neutral-weak">
                {playlistPage.supportThanks}
              </Text>
            </Column>
            
            <Column gap="16" marginTop="16">
              <Row gap="16" fillWidth style={{ justifyContent: "center" }}>
                <Button
                  variant="primary"
                  href="https://www.paypal.com/donate/?business=D9TH8CRYQ52ZL&no_recurring=0&item_name=Thank+you+for+your+donation%2C+this+helps+us+continue+creating+music+for+businesses.&currency_code=USD"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.newsletter.donateNow}
                </Button>
              </Row>
            </Column>
          </Column>
        )}
      </Column>
    </Column>
  );
}