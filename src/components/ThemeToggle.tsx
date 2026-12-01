"use client";

import { IconButton, useTheme } from "@once-ui-system/core";

import type React from "react";
import { useEffect, useState } from "react";

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [currentTheme, setCurrentTheme] = useState("light");

  useEffect(() => {
    setMounted(true);

    setCurrentTheme(theme || "light");
  }, [theme]);

  if (!mounted) {
    return null;
  }

  const icon = currentTheme === "dark" ? "light" : "dark";
  const nextTheme = currentTheme === "light" ? "dark" : "light";

  return (
    <IconButton
      size="l"
      variant="ghost"
      icon={icon}
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
      style={{ borderRadius: "999px" }}
    />
  );
};
