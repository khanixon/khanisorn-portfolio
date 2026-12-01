"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ToggleButton } from "@once-ui-system/core";
import type { Locale } from "@/utils/i18n";

function readCookieLocale(): Locale {
  if (typeof document === "undefined") return "th";
  const match = document.cookie.match(/(?:^|;\s*)locale=(th|en)/);
  return match?.[1] === "en" ? "en" : "th";
}

export function LanguageToggle() {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>("th");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setLocale(readCookieLocale());
    setMounted(true);
  }, []);

  const toggleLocale = () => {
    const next: Locale = locale === "th" ? "en" : "th";
    document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`;
    setLocale(next);
    router.refresh();
  };

  return (
    <ToggleButton
      size="l"
      prefixIcon="globe"
      onClick={toggleLocale}
      aria-label="Switch language"
      label={mounted ? (locale === "th" ? "TH" : "EN") : "TH"}
    />
  );
}
