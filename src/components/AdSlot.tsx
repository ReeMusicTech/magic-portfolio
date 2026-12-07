"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Column, Line, Row, Text } from "@once-ui-system/core";
import { useLocale } from "@/i18n/LocaleProvider";
import { adsense, adsenseEnabled, type AdPlacement } from "@/resources/adsense";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  /** Which ad unit to show; its slot id comes from the environment */
  placement: AdPlacement;
  marginTop?: "16" | "24" | "32" | "40" | "48";
  marginBottom?: "16" | "24" | "32" | "40" | "48";
}

/**
 * Responsive AdSense unit inside a card labeled "Advertisement" in the current language.
 * Renders nothing when AdSense or the placement's slot is not configured.
 */
export function AdSlot({ placement, marginTop = "32", marginBottom = "32" }: AdSlotProps) {
  const pathname = usePathname();
  const { t } = useLocale();
  const slot = adsense.slots[placement];
  const active = adsenseEnabled && slot !== "";

  // Client-side navigation keeps the page alive, so each route change needs a new push.
  // The <ins> is keyed by pathname, which gives AdSense a fresh, unfilled element.
  useEffect(() => {
    if (!active) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense throws if the element was already filled or is hidden; nothing to do
    }
  }, [pathname, active]);

  if (!active) return null;

  return (
    <Column
      as="aside"
      className="ad-slot"
      fillWidth
      gap="12"
      padding="16"
      radius="l"
      border="neutral-alpha-weak"
      background="neutral-alpha-weak"
      marginTop={marginTop}
      marginBottom={marginBottom}
      aria-label={t.ads.label}
    >
      <Row fillWidth gap="12" vertical="center">
        <Line background="neutral-alpha-medium" />
        <Text
          variant="label-default-xs"
          onBackground="neutral-weak"
          style={{ whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.08em" }}
        >
          {t.ads.label}
        </Text>
        <Line background="neutral-alpha-medium" />
      </Row>
      <ins
        key={pathname}
        className="adsbygoogle"
        style={{ display: "block", width: "100%", minHeight: "100px" }}
        data-ad-client={adsense.client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </Column>
  );
}
