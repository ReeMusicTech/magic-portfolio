"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Column, DropdownWrapper, Option, ToggleButton } from "@once-ui-system/core";

import {
  LOCALE_COOKIE,
  localeLabels,
  localizedPath,
  locales,
  splitLocale,
  type Locale,
} from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Header button with the i18n icon: moves to the same page under /es, /en or /pt */
export const LanguageSwitcher: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const { locale, t } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const changeLocale = (value: string) => {
    setIsOpen(false);
    if (value === locale) return;
    // The cookie only decides where "/" sends the visitor next time; the URL carries the language
    document.cookie = `${LOCALE_COOKIE}=${value}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    const { path } = splitLocale(pathname);
    const target = `${localizedPath(value as Locale, path)}${window.location.hash}`;
    startTransition(() => router.push(target));
  };

  return (
    <DropdownWrapper
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      placement="bottom-end"
      selectedOption={locale}
      trigger={
        <ToggleButton
          prefixIcon="language"
          label={localeLabels[locale].short}
          selected={isOpen}
          disabled={isPending}
          aria-label={t.nav.language}
        />
      }
      dropdown={
        <Column padding="4" gap="2" minWidth={10}>
          {locales.map((code: Locale) => (
            <Option
              key={code}
              value={code}
              label={localeLabels[code].name}
              hasPrefix={localeLabels[code].short}
              selected={code === locale}
              onClick={changeLocale}
            />
          ))}
        </Column>
      }
    />
  );
};
