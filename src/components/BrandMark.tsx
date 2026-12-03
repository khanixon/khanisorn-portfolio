import { Icon } from "@once-ui-system/core";
import type { IconName } from "@/resources/icons";

const COLOR_MAP = {
  "neutral-weak": "var(--neutral-on-background-weak)",
  "neutral-medium": "var(--neutral-on-background-medium)",
  "neutral-strong": "var(--neutral-on-background-strong)",
  "brand-weak": "var(--brand-on-background-weak)",
} as const;

export function BrandMark({
  logoSrc,
  fallbackIcon,
  size = 16,
  onBackground = "neutral-weak",
  className,
}: {
  logoSrc?: string;
  fallbackIcon?: IconName;
  size?: number;
  onBackground?: keyof typeof COLOR_MAP;
  className?: string;
}) {
  if (logoSrc) {
    return (
      <span
        aria-hidden="true"
        className={className}
        style={{
          display: "inline-block",
          width: `${size}px`,
          height: `${size}px`,
          flexShrink: 0,
          color: COLOR_MAP[onBackground],
          backgroundColor: "currentColor",
          WebkitMaskImage: `url(${logoSrc})`,
          maskImage: `url(${logoSrc})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          transition: "color 0.15s ease",
        }}
      />
    );
  }

  if (fallbackIcon) {
    return (
      <Icon
        name={fallbackIcon}
        size={size <= 14 ? "xs" : "s"}
        onBackground={onBackground}
      />
    );
  }

  return null;
}
