"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IconButton } from "@once-ui-system/core";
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

  const current: Locale = mounted ? locale : "th";

  return (
    <IconButton
      size="l"
      variant="ghost"
      onClick={toggleLocale}
      aria-label={current === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
      style={{ borderRadius: "999px" }}
    >
      <img
        src={current === "th" ? "/images/flags/th.svg" : "/images/flags/en.svg"}
        alt={current === "th" ? "Thai" : "English"}
        width={20}
        height={20}
        style={{
          borderRadius: "999px",
          objectFit: "cover",
          display: "block",
        }}
      />
    </IconButton>
  );
}
