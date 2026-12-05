"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/utils/i18n";

type CharacterType = "dog" | "cat";

type LandmarkKind =
  | "swing"
  | "temple"
  | "elephant"
  | "baiyoke"
  | "mahanakhon"
  | "iconsiam";

interface SkylineItem {
  x: number;
  width: number;
  kind: "building" | LandmarkKind;
  height?: number;
  roof?: "flat" | "stepped" | "antenna" | "slanted";
  windowStyle?: "grid" | "stripes" | "sparse";
}

type ObstacleKind = "cone" | "hydrant" | "bin" | "person" | "bike" | "moto" | "car";

/** Returns horizontal wheel contact offsets relative to the obstacle's left edge. */
function getVehicleWheelOffsets(kind: ObstacleKind): number[] {
  if (kind === "bike") return [7, 27];
  if (kind === "moto") return [8, 32];
  if (kind === "car") return [13, 49];
  return [];
}

interface Obstacle {
  x: number;
  width: number;
  height: number;
  kind: ObstacleKind;
  extraSpeed: number;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
}

const GROUND_OFFSET = 22;
const CANVAS_HEIGHT = 128;
const PLAYER_X = 38;
const PLAYER_SIZE = 24;
const GRAVITY = 0.62;
const JUMP_VELOCITY = -9.6;

function CharacterIcon({ type }: { type: CharacterType }) {
  if (type === "dog") {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className="runner-sprite"
        aria-hidden="true"
      >
        {/* Cute Pixel Dog */}
        <rect x="6" y="5" width="11" height="9" rx="1" fill="#f6f5f8" />
        <rect x="4" y="6" width="3" height="6" rx="1" fill="#fb7185" />
        <rect x="16" y="8" width="4" height="5" rx="1" fill="#f6f5f8" />
        <rect x="19" y="8" width="2" height="2" fill="#121318" />
        <rect x="13" y="7" width="2" height="2" fill="#121318" />
        <rect x="5" y="13" width="11" height="6" rx="1" fill="#f6f5f8" />
        <rect x="2" y="11" width="3" height="3" fill="#fb7185" />
        <rect x="6" y="19" width="3" height="3" fill="#dcdbe3" className="runner-leg-a" />
        <rect x="13" y="19" width="3" height="3" fill="#dcdbe3" className="runner-leg-b" />
      </svg>
    );
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="runner-sprite"
      aria-hidden="true"
    >
      {/* Cute Pixel Cat */}
      <polygon points="6,7 9,3 11,7" fill="#f6f5f8" />
      <polygon points="13,7 16,3 18,7" fill="#f6f5f8" />
      <rect x="6" y="7" width="12" height="7" rx="1" fill="#f6f5f8" />
      <rect x="9" y="9" width="2" height="2" fill="#121318" />
      <rect x="14" y="9" width="2" height="2" fill="#121318" />
      <rect x="12" y="11" width="2" height="1.5" fill="#fb7185" />
      <rect x="5" y="13" width="10" height="6" rx="1" fill="#f6f5f8" />
      <rect x="2" y="9" width="2" height="6" rx="1" fill="#fb7185" />
      <rect x="6" y="19" width="3" height="3" fill="#dcdbe3" className="runner-leg-a" />
      <rect x="12" y="19" width="3" height="3" fill="#dcdbe3" className="runner-leg-b" />
    </svg>
  );
}

export function FooterCityGame({
  headerLeft,
  headerRight,
}: {
  headerLeft?: ReactNode;
  headerRight?: ReactNode;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const expandWrapperRef = useRef<HTMLDivElement | null>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterType | null>(null);
  const [highScore, setHighScore] = useState(0);
  const [locale, setLocale] = useState<Locale>("th");
  const highScoreRef = useRef(0);
  const characterRef = useRef<CharacterType>("dog");
  const localeRef = useRef<Locale>("th");

  useEffect(() => {
    const readLocale = () => {
      const match = document.cookie.match(/(?:^|;\s*)locale=(th|en)/);
      const next: Locale = match?.[1] === "en" ? "en" : "th";
      localeRef.current = next;
      setLocale((prev) => (prev === next ? prev : next));
    };
    readLocale();
    const id = setInterval(readLocale, 400);
    return () => clearInterval(id);
  }, []);

  const stateRef = useRef({
    status: "ready" as
      | "ready"
      | "intro"
      | "playing"
      | "whoops"
      | "braking"
      | "gameover",
    playerX: PLAYER_X,
    playerY: 0,
    playerVy: 0,
    isJumpHeld: false,
    score: 0,
    speed: 4.1,
    legFrame: 0,
    roadOffset: 0,
    btsTrackOffset: 0,
    btsX: -220,
    btsTimer: 220,
    planeX: -90,
    planeY: 20,
    planeTimer: 520,
    introFrame: 0,
    reactionFrame: 0,
    gameOverReason: "static" as "static" | "vehicle",
    smokePuffs: [] as SmokePuff[],
    spawnTimer: 45,
    obstacles: [] as Obstacle[],
    otherCharX: 0,
    skyline: [] as SkylineItem[],
    buildingsSinceLandmark: 0,
    landmarkBag: [] as LandmarkKind[],
  });

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("footer-city-hi") || "0");
      if (!Number.isNaN(saved) && saved > 0) {
        highScoreRef.current = saved;
        setHighScore(saved);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const beginIntroChase = () => {
    const s = stateRef.current;
    s.status = "intro";
    s.playerX = PLAYER_X;
    s.playerY = 0;
    s.playerVy = 0;
    s.isJumpHeld = false;
    s.score = 0;
    s.speed = 4.1;
    s.introFrame = 0;
    s.reactionFrame = 0;
    s.smokePuffs = [];
    s.otherCharX = characterRef.current === "cat" ? -24 : PLAYER_X + 48;
    s.spawnTimer = 42;
    s.obstacles = [];
  };

  const startOrJump = () => {
    const s = stateRef.current;
    if (s.status === "ready" || s.status === "gameover") {
      beginIntroChase();
      return;
    }

    if ((s.status === "playing" || s.status === "intro") && s.playerY >= -0.5) {
      s.playerVy = JUMP_VELOCITY;
      s.isJumpHeld = true;
    }
  };

  const releaseJump = () => {
    const s = stateRef.current;
    s.isJumpHeld = false;
    // Cut upward momentum on early release for snappy short hops
    if (s.status === "playing" && s.playerVy < -4.8) {
      s.playerVy = -4.8;
    }
  };

  const handleSelectCharacter = (char: CharacterType) => {
    characterRef.current = char;
    const wasCollapsed = selectedCharacter === null;

    if (wasCollapsed) {
      setSelectedCharacter(char);
      const s = stateRef.current;
      s.status = "ready";
      s.playerX = PLAYER_X;
      s.otherCharX = char === "cat" ? -34 : PLAYER_X + 48;
      s.playerY = 0;
      s.playerVy = 0;
      s.score = 0;
      s.speed = 4.1;
      s.obstacles = [];
    } else if (selectedCharacter === char) {
      stateRef.current.status = "ready";
      stateRef.current.playerX = PLAYER_X;
      setSelectedCharacter(null);
    } else {
      setSelectedCharacter(char);
      stateRef.current.status = "ready";
      stateRef.current.obstacles = [];
      stateRef.current.playerX = PLAYER_X;
      stateRef.current.otherCharX = char === "cat" ? -34 : PLAYER_X + 48;
      stateRef.current.playerY = 0;
      stateRef.current.playerVy = 0;
    }
  };

  useEffect(() => {
    if (!selectedCharacter) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      if (e.repeat) {
        if (
          stateRef.current.status === "playing" ||
          stateRef.current.status === "intro"
        ) {
          e.preventDefault();
        }
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const isCanvasFocused = document.activeElement === canvasRef.current;
      if (
        stateRef.current.status === "playing" ||
        stateRef.current.status === "intro" ||
        isCanvasFocused
      ) {
        e.preventDefault();
        startOrJump();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "ArrowUp") return;
      releaseJump();
    };

    const handleBlur = () => {
      releaseJump();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [selectedCharacter]);

  useEffect(() => {
    if (!selectedCharacter) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 600;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = Math.max(260, Math.floor(parent.clientWidth));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = CANVAS_HEIGHT * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${CANVAS_HEIGHT}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const allLandmarks: LandmarkKind[] = [
      "swing",
      "temple",
      "elephant",
      "baiyoke",
      "mahanakhon",
      "iconsiam",
    ];

    const landmarkWidths: Record<LandmarkKind, number> = {
      swing: 32,
      temple: 44,
      elephant: 46,
      baiyoke: 26,
      mahanakhon: 26,
      iconsiam: 60,
    };

    const nextLandmarkFromBag = (): LandmarkKind => {
      const s = stateRef.current;
      if (s.landmarkBag.length === 0) {
        const copy = [...allLandmarks];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        s.landmarkBag = copy;
      }
      return s.landmarkBag.pop()!;
    };

    const createNextSkylineItem = (startX: number): SkylineItem => {
      const s = stateRef.current;
      const shouldSpawnLandmark =
        s.buildingsSinceLandmark >= 6 &&
        (s.buildingsSinceLandmark >= 10 || Math.random() < 0.35);

      if (shouldSpawnLandmark) {
        s.buildingsSinceLandmark = 0;
        const kind = nextLandmarkFromBag();
        return {
          x: startX,
          width: landmarkWidths[kind],
          kind,
        };
      }

      s.buildingsSinceLandmark += 1;
      const roofs: SkylineItem["roof"][] = ["flat", "stepped", "antenna", "slanted"];
      const winStyles: SkylineItem["windowStyle"][] = ["grid", "stripes", "sparse"];
      return {
        x: startX,
        width: 18 + Math.floor(Math.random() * 18),
        height: 20 + Math.floor(Math.random() * 34),
        kind: "building",
        roof: roofs[Math.floor(Math.random() * roofs.length)],
        windowStyle: winStyles[Math.floor(Math.random() * winStyles.length)],
      };
    };

    const ensureSkylineFilled = () => {
      const s = stateRef.current;
      let cursor =
        s.skyline.length > 0
          ? s.skyline[s.skyline.length - 1].x +
            s.skyline[s.skyline.length - 1].width +
            6 +
            Math.floor(Math.random() * 10)
          : 8;

      while (cursor < width + 140) {
        const item = createNextSkylineItem(cursor);
        s.skyline.push(item);
        cursor = item.x + item.width + 6 + Math.floor(Math.random() * 10);
      }
    };

    if (stateRef.current.skyline.length === 0) {
      ensureSkylineFilled();
    }

    const drawSkyline = () => {
      const groundY = CANVAS_HEIGHT - GROUND_OFFSET;
      const fillBuilding = "#1a1c24";
      const fillAccent = "#6b2639";
      const fillWindow = "#3c232d";

      for (const item of stateRef.current.skyline) {
        const x = item.x;
        if (x + item.width < -10 || x > width + 10) continue;

        if (item.kind === "building") {
          const h = item.height || 30;
          const by = groundY - h;
          ctx.fillStyle = fillBuilding;
          ctx.fillRect(x, by, item.width, h);

          if (item.roof === "stepped" && item.width >= 22) {
            ctx.fillRect(x + 4, by - 5, item.width - 8, 5);
          } else if (item.roof === "antenna") {
            ctx.fillRect(x + Math.floor(item.width / 2) - 1, by - 8, 2, 8);
          } else if (item.roof === "slanted") {
            ctx.beginPath();
            ctx.moveTo(x, by);
            ctx.lineTo(x + item.width, by - 6);
            ctx.lineTo(x + item.width, by);
            ctx.closePath();
            ctx.fill();
          }

          ctx.fillStyle = fillWindow;
          if (item.windowStyle === "stripes") {
            for (let wy = by + 6; wy < groundY - 6; wy += 7) {
              ctx.fillRect(x + 4, wy, item.width - 8, 2);
            }
          } else {
            for (let wy = by + 6; wy < groundY - 7; wy += 9) {
              for (let wx = x + 4; wx < x + item.width - 5; wx += 7) {
                if (item.windowStyle === "sparse" && (wx + wy) % 4 === 0) continue;
                ctx.fillRect(wx, wy, 3, 4);
              }
            }
          }
          continue;
        }

        if (item.kind === "swing") {
          ctx.fillStyle = fillAccent;
          ctx.fillRect(x + 6, groundY - 34, 3, 34);
          ctx.fillRect(x + 22, groundY - 34, 3, 34);
          ctx.fillRect(x + 2, groundY - 36, 27, 3);
          ctx.fillRect(x + 4, groundY - 39, 23, 2);
        } else if (item.kind === "temple") {
          ctx.fillStyle = fillBuilding;
          ctx.fillRect(x + 4, groundY - 12, 34, 12);
          ctx.fillRect(x + 9, groundY - 22, 24, 10);
          ctx.fillRect(x + 14, groundY - 32, 14, 10);
          ctx.fillRect(x + 18, groundY - 42, 6, 10);
          ctx.fillStyle = fillAccent;
          ctx.fillRect(x + 20, groundY - 50, 2, 8);
          ctx.fillStyle = fillBuilding;
          ctx.fillRect(x, groundY - 22, 6, 22);
          ctx.fillRect(x + 36, groundY - 22, 6, 22);
        } else if (item.kind === "elephant") {
          ctx.fillStyle = fillBuilding;
          ctx.fillRect(x + 4, groundY - 46, 10, 46);
          ctx.fillRect(x + 18, groundY - 46, 10, 46);
          ctx.fillRect(x + 32, groundY - 46, 10, 46);
          ctx.fillRect(x + 4, groundY - 46, 38, 12);
          ctx.fillRect(x, groundY - 42, 5, 10);
          ctx.fillStyle = fillAccent;
          ctx.fillRect(x + 28, groundY - 32, 5, 2);
          ctx.fillStyle = fillWindow;
          ctx.fillRect(x + 8, groundY - 41, 2, 2);
          ctx.fillRect(x + 22, groundY - 41, 2, 2);
          ctx.fillRect(x + 36, groundY - 41, 2, 2);
          ctx.fillRect(x + 8, groundY - 24, 2, 3);
          ctx.fillRect(x + 22, groundY - 24, 2, 3);
        } else if (item.kind === "baiyoke") {
          ctx.fillStyle = fillBuilding;
          ctx.fillRect(x + 2, groundY - 42, 22, 42);
          ctx.fillRect(x + 5, groundY - 56, 16, 14);
          ctx.fillRect(x + 8, groundY - 62, 10, 6);
          ctx.fillStyle = fillAccent;
          ctx.fillRect(x + 12, groundY - 74, 2, 12);
          ctx.fillStyle = fillWindow;
          for (let wy = groundY - 52; wy < groundY - 8; wy += 8) {
            ctx.fillRect(x + 8, wy, 3, 3);
            ctx.fillRect(x + 15, wy, 3, 3);
          }
        } else if (item.kind === "mahanakhon") {
          ctx.fillStyle = fillBuilding;
          ctx.fillRect(x + 2, groundY - 68, 22, 68);
          ctx.fillStyle = "#121318";
          ctx.fillRect(x + 2, groundY - 54, 6, 8);
          ctx.fillRect(x + 16, groundY - 42, 8, 9);
          ctx.fillRect(x + 2, groundY - 28, 7, 8);
          ctx.fillStyle = fillWindow;
          ctx.fillRect(x + 9, groundY - 52, 4, 4);
          ctx.fillRect(x + 9, groundY - 40, 4, 4);
          ctx.fillRect(x + 11, groundY - 26, 4, 4);
          ctx.fillRect(x + 6, groundY - 62, 14, 3);
        } else if (item.kind === "iconsiam") {
          ctx.fillStyle = fillBuilding;
          ctx.fillRect(x + 2, groundY - 22, 56, 22);
          ctx.fillRect(x + 8, groundY - 58, 13, 36);
          ctx.fillRect(x + 10, groundY - 63, 9, 5);
          ctx.fillRect(x + 30, groundY - 50, 12, 28);
          ctx.fillRect(x + 32, groundY - 54, 8, 4);
          ctx.fillStyle = fillWindow;
          for (let wx = 7; wx <= 50; wx += 7) {
            ctx.fillRect(x + wx, groundY - 18, 2, 12);
          }
          ctx.fillRect(x + 13, groundY - 52, 2, 24);
          ctx.fillRect(x + 35, groundY - 44, 2, 18);
        }
      }
    };

    const drawDog = (xPos: number, yOffset: number, legFrame: number, isStartled: boolean) => {
      const baseY = CANVAS_HEIGHT - GROUND_OFFSET - PLAYER_SIZE + yOffset;
      const x = xPos;
      const step = Math.floor(legFrame / 6) % 2;
      const isRunning =
        stateRef.current.status === "playing" || stateRef.current.status === "intro";

      ctx.fillStyle = "#fb7185";
      ctx.fillRect(x, baseY + (step === 0 ? 11 : 10), 4, 3);

      ctx.fillStyle = "#f6f5f8";
      ctx.fillRect(x + 4, baseY + 11, 13, 8);
      ctx.fillRect(x + 12, baseY + 3, 9, 9);
      ctx.fillRect(x + 20, baseY + 6, 4, 5);

      ctx.fillStyle = "#fb7185";
      ctx.fillRect(x + 11, baseY + 4, 3, 6);

      // Startled wide eyes vs normal eye
      if (isStartled) {
        ctx.fillStyle = "#121318";
        ctx.fillRect(x + 16, baseY + 4, 4, 4);
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(x + 17, baseY + 5, 2, 2);
        ctx.fillStyle = "#121318";
        ctx.fillRect(x + 18, baseY + 5.5, 1, 1);
      } else {
        ctx.fillStyle = "#121318";
        ctx.fillRect(x + 17, baseY + 5, 2, 2);
      }
      ctx.fillStyle = "#121318";
      ctx.fillRect(x + 22, baseY + 6, 2, 2);

      ctx.fillStyle = "#dcdbe3";
      if (yOffset < -2 || !isRunning) {
        ctx.fillRect(x + 5, baseY + 19, 3, 5);
        ctx.fillRect(x + 13, baseY + 19, 3, 5);
      } else if (step === 0) {
        ctx.fillRect(x + 5, baseY + 19, 3, 5);
        ctx.fillRect(x + 13, baseY + 19, 3, 2);
      } else {
        ctx.fillRect(x + 5, baseY + 19, 3, 2);
        ctx.fillRect(x + 13, baseY + 19, 3, 5);
      }
    };

    const drawCat = (xPos: number, yOffset: number, legFrame: number, isStartled: boolean) => {
      const baseY = CANVAS_HEIGHT - GROUND_OFFSET - PLAYER_SIZE + yOffset;
      const x = xPos;
      const step = Math.floor(legFrame / 6) % 2;
      const isRunning =
        stateRef.current.status === "playing" || stateRef.current.status === "intro";

      ctx.fillStyle = "#fb7185";
      ctx.fillRect(x + 1, baseY + 6, 2, 8);
      ctx.fillRect(x + 2, baseY + 5, 2, 2);

      ctx.fillStyle = "#f6f5f8";
      ctx.fillRect(x + 4, baseY + 12, 12, 7);
      ctx.fillRect(x + 12, baseY + 4, 10, 8);
      ctx.fillRect(x + 13, baseY + 1, 2, 3);
      ctx.fillRect(x + 19, baseY + 1, 2, 3);

      // Startled wide eyes vs normal eyes
      if (isStartled) {
        ctx.fillStyle = "#121318";
        ctx.fillRect(x + 14, baseY + 5, 3, 3);
        ctx.fillRect(x + 18, baseY + 5, 3, 3);
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(x + 15, baseY + 6, 1.5, 1.5);
        ctx.fillRect(x + 19, baseY + 6, 1.5, 1.5);
      } else {
        ctx.fillStyle = "#121318";
        ctx.fillRect(x + 15, baseY + 6, 2, 2);
        ctx.fillRect(x + 19, baseY + 6, 2, 2);
      }
      ctx.fillStyle = "#fb7185";
      ctx.fillRect(x + 17, baseY + 9, 2, 1.5);

      ctx.fillStyle = "#dcdbe3";
      if (yOffset < -2 || !isRunning) {
        ctx.fillRect(x + 5, baseY + 19, 3, 5);
        ctx.fillRect(x + 12, baseY + 19, 3, 5);
      } else if (step === 0) {
        ctx.fillRect(x + 5, baseY + 19, 3, 5);
        ctx.fillRect(x + 12, baseY + 19, 3, 2);
      } else {
        ctx.fillRect(x + 5, baseY + 19, 3, 2);
        ctx.fillRect(x + 12, baseY + 19, 3, 5);
      }
    };

    const drawObstacle = (obs: Obstacle) => {
      const groundY = CANVAS_HEIGHT - GROUND_OFFSET;
      const y = groundY - obs.height;

      if (obs.kind === "cone") {
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 5, y, 4, 6);
        ctx.fillRect(obs.x + 3, y + 6, 8, 6);
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 3, y + 8, 8, 3);
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 1, y + 12, 12, 5);
        ctx.fillRect(obs.x, groundY - 3, obs.width, 3);
      } else if (obs.kind === "hydrant") {
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 3, y + 3, 8, obs.height - 3);
        ctx.fillRect(obs.x + 5, y, 4, 3);
        ctx.fillRect(obs.x + 1, y + 7, 12, 4);
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 5, y + 8, 4, 2);
      } else if (obs.kind === "bin") {
        ctx.fillStyle = "#a8a7b5";
        ctx.fillRect(obs.x + 1, y + 3, obs.width - 2, obs.height - 3);
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x, y + 1, obs.width, 3);
        ctx.fillRect(obs.x + 5, y, obs.width - 10, 1.5);
      } else if (obs.kind === "person") {
        // Walking pedestrian (facing left, ~1.75x pet height)
        const s = stateRef.current;
        const isWalking = s.status === "playing" || s.status === "intro";
        const step = Math.floor(s.legFrame / 11) % 2;

        // Head, hair & eye (facing left)
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 5, groundY - 40, 7, 7);
        ctx.fillStyle = "#64748b";
        ctx.fillRect(obs.x + 5, groundY - 42, 8, 3); // hair top
        ctx.fillRect(obs.x + 11, groundY - 40, 2, 5); // hair back
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 6, groundY - 37, 1.5, 1.5); // eye

        // Torso / hoodie + shoulder bag accent
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x + 4, groundY - 32, 9, 14);
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 7, groundY - 29, 5, 5);

        // Swinging arm
        ctx.fillStyle = "#f6f5f8";
        if (!isWalking) {
          ctx.fillRect(obs.x + 7, groundY - 30, 3, 10);
        } else if (step === 0) {
          ctx.fillRect(obs.x + 3, groundY - 30, 3, 9);
        } else {
          ctx.fillRect(obs.x + 10, groundY - 30, 3, 9);
        }

        // Walking legs + shoes
        ctx.fillStyle = "#94a3b8";
        if (!isWalking) {
          ctx.fillRect(obs.x + 5, groundY - 18, 3.5, 15);
          ctx.fillRect(obs.x + 9.5, groundY - 18, 3.5, 15);
          ctx.fillStyle = "#f6f5f8";
          ctx.fillRect(obs.x + 4, groundY - 3, 5, 3);
          ctx.fillRect(obs.x + 8.5, groundY - 3, 5, 3);
        } else if (step === 0) {
          ctx.fillRect(obs.x + 3, groundY - 18, 3.5, 15);
          ctx.fillRect(obs.x + 11, groundY - 18, 3.5, 14);
          ctx.fillStyle = "#f6f5f8";
          ctx.fillRect(obs.x + 2, groundY - 3, 5, 3);
          ctx.fillRect(obs.x + 11, groundY - 4, 5, 3);
        } else {
          ctx.fillRect(obs.x + 5, groundY - 18, 3.5, 14);
          ctx.fillRect(obs.x + 9, groundY - 18, 3.5, 15);
          ctx.fillStyle = "#f6f5f8";
          ctx.fillRect(obs.x + 4, groundY - 4, 5, 3);
          ctx.fillRect(obs.x + 8, groundY - 3, 5, 3);
        }
      } else if (obs.kind === "bike") {
        // Oncoming Bicycle with full-size seated rider (facing left)
        // Wheels (outer tire, inner rim, hub)
        ctx.fillStyle = "#a8a7b5";
        ctx.fillRect(obs.x + 1, groundY - 12, 12, 12);
        ctx.fillRect(obs.x + 21, groundY - 12, 12, 12);
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 3, groundY - 10, 8, 8);
        ctx.fillRect(obs.x + 23, groundY - 10, 8, 8);
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x + 6.5, groundY - 6.5, 1.5, 1.5);
        ctx.fillRect(obs.x + 26.5, groundY - 6.5, 1.5, 1.5);
        // Spokes
        ctx.fillStyle = "#64748b";
        ctx.fillRect(obs.x + 6.5, groundY - 10, 1, 8);
        ctx.fillRect(obs.x + 3, groundY - 6.5, 8, 1);
        ctx.fillRect(obs.x + 26.5, groundY - 10, 1, 8);
        ctx.fillRect(obs.x + 23, groundY - 6.5, 8, 1);

        // Frame & handlebars
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 9, groundY - 19, 14, 2); // top tube
        ctx.fillRect(obs.x + 10, groundY - 11, 16, 2); // bottom stay
        ctx.fillRect(obs.x + 7, groundY - 24, 2, 18); // front fork & stem
        ctx.fillRect(obs.x + 21, groundY - 22, 2, 13); // seat tube
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 6, groundY - 25, 5, 2); // handlebars
        ctx.fillRect(obs.x + 20, groundY - 22, 5, 2); // saddle

        // Seated full-size rider legs & pedal
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(obs.x + 15, groundY - 21, 7, 4); // thigh
        ctx.fillRect(obs.x + 14, groundY - 17, 3.5, 8); // shin
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 13, groundY - 10, 4.5, 2.5); // shoe on pedal

        // Full-size rider torso + arm reaching handlebar
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x + 16, groundY - 34, 8.5, 13);
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 20, groundY - 32, 4, 6); // backpack accent
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 10, groundY - 28, 7, 2.5); // arm

        // Full-size rider head (7x7) & helmet facing left
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 14, groundY - 40, 7, 7);
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 15, groundY - 37.5, 1.5, 1.5); // eye
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 13, groundY - 42, 8.5, 3); // helmet
      } else if (obs.kind === "moto") {
        // Oncoming Motorcycle with full-size seated rider (facing left)
        // Chunky tires
        ctx.fillStyle = "#a8a7b5";
        ctx.fillRect(obs.x + 2, groundY - 12, 12, 12);
        ctx.fillRect(obs.x + 26, groundY - 12, 12, 12);
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 5, groundY - 9, 6, 6);
        ctx.fillRect(obs.x + 29, groundY - 9, 6, 6);
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x + 7.5, groundY - 6.5, 1.5, 1.5);
        ctx.fillRect(obs.x + 31.5, groundY - 6.5, 1.5, 1.5);

        // Engine, footrest & exhaust pipe
        ctx.fillStyle = "#64748b";
        ctx.fillRect(obs.x + 14, groundY - 14, 12, 7);
        ctx.fillStyle = "#a8a7b5";
        ctx.fillRect(obs.x + 28, groundY - 10, 11, 3); // exhaust

        // Scooter/moto fairing, body & seat
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 5, groundY - 24, 8, 14); // front shield
        ctx.fillRect(obs.x + 12, groundY - 20, 22, 7); // body
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(obs.x + 7, groundY - 28, 4.5, 4); // windshield
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x + 10, groundY - 25, 4.5, 2); // handlebar
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 18, groundY - 22, 13, 3); // seat
        // Headlight
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 2, groundY - 21, 3, 4);

        // Seated full-size rider leg & boot
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(obs.x + 19, groundY - 21, 4.5, 9);
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 17, groundY - 12, 5, 2.5);

        // Full-size rider jacket (9x13) & arm to handlebars
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x + 18, groundY - 35, 9, 13);
        ctx.fillRect(obs.x + 12, groundY - 28, 7, 2.5); // arm
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 21, groundY - 32, 5, 5); // jacket stripe

        // Full-face helmet over full-size head & dark visor facing left
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 17, groundY - 44, 9, 8);
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 17, groundY - 41, 4.5, 3.5); // visor
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 19, groundY - 44, 5.5, 1.5); // helmet stripe
      } else if (obs.kind === "car") {
        // Oncoming City Sedan (facing left, shorter than standing human, wider than moto)
        // Main body
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x, groundY - 20, obs.width, 14);
        // Cabin & roof
        ctx.fillRect(obs.x + 15, groundY - 32, 34, 12);
        // Windows + clearly visible driver at the steering wheel
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 17, groundY - 30, 14, 9);
        ctx.fillRect(obs.x + 33, groundY - 30, 13, 9);
        // Steering wheel
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(obs.x + 18, groundY - 24, 2.5, 3);
        // Driver torso/shoulders & arm on wheel
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 22, groundY - 24, 7, 3);
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 19.5, groundY - 23.5, 3, 1.5);
        // Driver head, hair & eye (facing left)
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x + 23, groundY - 29, 5.5, 5);
        ctx.fillStyle = "#64748b";
        ctx.fillRect(obs.x + 23, groundY - 30, 6, 2); // hair top
        ctx.fillRect(obs.x + 27.5, groundY - 29, 1.5, 3); // hair back
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 24, groundY - 27, 1.5, 1.5); // eye
        // Door handle
        ctx.fillStyle = "#64748b";
        ctx.fillRect(obs.x + 28, groundY - 16, 4, 1.5);
        // Bumper, trim & lights
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(obs.x - 1, groundY - 12, 3, 5);
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(obs.x + 1, groundY - 13, obs.width - 2, 2.5); // side stripe
        ctx.fillRect(obs.x + obs.width - 2, groundY - 18, 2, 4); // taillight
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(obs.x - 1, groundY - 18, 3, 5); // headlight
        // Wheels
        ctx.fillStyle = "#a8a7b5";
        ctx.fillRect(obs.x + 7, groundY - 12, 12, 12);
        ctx.fillRect(obs.x + 43, groundY - 12, 12, 12);
        ctx.fillStyle = "#121318";
        ctx.fillRect(obs.x + 10, groundY - 9, 6, 6);
        ctx.fillRect(obs.x + 46, groundY - 9, 6, 6);
        ctx.fillStyle = "#dcdbe3";
        ctx.fillRect(obs.x + 12, groundY - 7, 2, 2);
        ctx.fillRect(obs.x + 48, groundY - 7, 2, 2);
      }
    };

    const drawAirplane = (px: number, py: number, frame: number) => {
      if (px < -40 || px > width + 40) return;

      // Minimal distant passenger plane silhouette
      ctx.fillStyle = "#3e4150";
      ctx.fillRect(px, py - 3, 3, 3); // tail fin
      ctx.fillRect(px, py, 14, 2); // fuselage
      ctx.fillRect(px + 5, py + 2, 5, 1.5); // wing

      // Blinking navigation & strobe lights
      const blink = Math.floor(frame / 16) % 3;
      if (blink === 0) {
        ctx.fillStyle = "#fb7185";
        ctx.fillRect(px + 6, py + 2, 1.5, 1.5); // red beacon
      } else if (blink === 1) {
        ctx.fillStyle = "#f6f5f8";
        ctx.fillRect(px + 13, py, 1.5, 1.5); // white strobe
      }
    };

    const drawBtsLayer = (trackOffset: number, btsX: number) => {
      const groundY = CANVAS_HEIGHT - GROUND_OFFSET;
      const trackY = groundY - 26;

      // Elevated BTS viaduct beam (solid slate gray)
      ctx.fillStyle = "#23252f";
      ctx.fillRect(0, trackY, width, 4);
      ctx.fillStyle = "#1c1e27";
      ctx.fillRect(0, trackY + 4, width, 2);

      // Viaduct pillars
      for (let px = -trackOffset; px < width + 120; px += 120) {
        ctx.fillStyle = "#20222c";
        ctx.fillRect(px, trackY + 4, 6, groundY - (trackY + 4));
        ctx.fillRect(px - 3, trackY + 4, 12, 3);
      }

      // Passing BTS Skytrain (solid muted gray-white so layers never bleed through)
      if (btsX > -160 && btsX < width + 40) {
        const carW = 36;
        const carGap = 2;
        const carH = 10;
        const trainY = trackY - carH;

        for (let i = 0; i < 3; i++) {
          const cx = btsX + i * (carW + carGap);
          // Solid muted gray-white body
          ctx.fillStyle = "#4d5060";
          ctx.fillRect(cx, trainY, carW, carH);
          // Roof
          ctx.fillStyle = "#353744";
          ctx.fillRect(cx + 1, trainY - 1, carW - 2, 1.5);
          // Signature stripe
          ctx.fillStyle = "#a64058";
          ctx.fillRect(cx, trainY + carH - 2.5, carW, 1.5);
          // Passenger windows
          ctx.fillStyle = "#161820";
          for (let wx = 4; wx < carW - 5; wx += 6) {
            ctx.fillRect(cx + wx, trainY + 2, 4, 4);
          }
        }
        // Subtle headlight
        ctx.fillStyle = "#c95b73";
        ctx.fillRect(btsX + 3 * (carW + carGap) - 2, trainY + 4, 3, 2);
      }
    };

    const loop = () => {
      const s = stateRef.current;
      if (!Array.isArray(s.smokePuffs)) {
        s.smokePuffs = [];
      }
      if (typeof s.planeTimer !== "number") {
        s.planeTimer = 520;
        s.planeX = -90;
        s.planeY = 20;
      }

      if (s.status === "ready") {
        s.playerX = PLAYER_X;
      }

      if (s.status === "intro" || s.status === "playing") {
        let gravityStep = GRAVITY;
        if (s.status === "playing") {
          if (!s.isJumpHeld) {
            // Quick tap: snap to peak and drop back down fast
            gravityStep = s.playerVy < 0 ? GRAVITY * 1.5 : GRAVITY * 1.45;
          } else if (s.playerVy >= 0) {
            // Held jump: crisp takeoff, slightly gentler descent (without feeling floaty)
            gravityStep = GRAVITY * 0.78;
          }
        }
        s.playerVy += gravityStep;
        s.playerY += s.playerVy;
        if (s.playerY >= 0) {
          s.playerY = 0;
          s.playerVy = 0;
          s.isJumpHeld = false;
        }

        s.legFrame += 1;
        s.roadOffset = (s.roadOffset + s.speed) % 28;
        s.btsTrackOffset = (s.btsTrackOffset + s.speed * 0.48) % 120;

        // BTS train movement (appears occasionally)
        if (s.btsTimer > 0) {
          s.btsTimer -= 1;
          if (s.btsTimer <= 0) {
            s.btsX = -150;
          }
        } else {
          s.btsX += 3.0;
          if (s.btsX > width + 60) {
            s.btsX = -220;
            s.btsTimer = 380 + Math.floor(Math.random() * 340);
          }
        }

        // Rare airplane flying across upper sky
        if (s.planeTimer > 0) {
          s.planeTimer -= 1;
          if (s.planeTimer <= 0) {
            s.planeX = -80;
            s.planeY = 18 + Math.floor(Math.random() * 10);
          }
        } else {
          s.planeX += 1.35;
          if (s.planeX > width + 60) {
            s.planeX = -90;
            s.planeTimer = 780 + Math.floor(Math.random() * 620);
          }
        }

        const skylineSpeed = s.speed * 0.22;
        for (const item of s.skyline) {
          item.x -= skylineSpeed;
        }
        while (s.skyline.length > 0 && s.skyline[0].x + s.skyline[0].width < -20) {
          s.skyline.shift();
        }
        ensureSkylineFilled();

        if (s.status === "intro") {
          s.introFrame += 1;

          if (characterRef.current === "cat") {
            if (s.introFrame <= 48) {
              const t1 = s.introFrame / 48;
              const easeOut = 1 - Math.pow(1 - t1, 3);
              s.otherCharX = -24 + (PLAYER_X - 4 - -24) * easeOut;
              s.playerX = PLAYER_X + 44 * easeOut;
              if (s.introFrame === 18 && s.playerY === 0) {
                s.playerVy = -5.4;
              }
            } else {
              const t2 = Math.min(1, (s.introFrame - 48) / 55);
              const dogEaseOut = 1 - Math.pow(1 - t2, 2);
              const catEaseIn = t2 * t2;
              s.otherCharX = PLAYER_X - 4 + (-34 - (PLAYER_X - 4)) * dogEaseOut;
              s.playerX = PLAYER_X + 44 + (PLAYER_X - (PLAYER_X + 44)) * catEaseIn;
              if (s.introFrame >= 103) {
                s.playerX = PLAYER_X;
                s.status = "playing";
              }
            }
          } else {
            if (s.introFrame > 48) {
              const t2 = Math.min(1, (s.introFrame - 48) / 55);
              const easeIn = t2 * t2;
              s.otherCharX =
                PLAYER_X + 48 + (width + 34 - (PLAYER_X + 48)) * easeIn;
              if (s.introFrame >= 103) {
                s.status = "playing";
              }
            }
          }
        } else {
          s.score += 0.15;
          s.speed = Math.min(8.4, 4.1 + s.score * 0.004);

          s.spawnTimer -= 1;
          if (s.spawnTimer <= 0) {
            const roll = Math.random();
            const staticKinds: ObstacleKind[] = ["cone", "hydrant", "bin"];
            let kind: ObstacleKind;

            // Step-by-step difficulty progression by score:
            // 1) < 60: static objects only (cone, hydrant, bin)
            // 2) 60..139: introduce walking pedestrians (person)
            // 3) 140..259: introduce bicycles (bike)
            // 4) 260..399: introduce motorcycles (moto)
            // 5) >= 400: introduce city cars (car) and ramp vehicle frequency
            if (s.score < 60) {
              kind = staticKinds[Math.floor(Math.random() * staticKinds.length)];
            } else if (s.score < 140) {
              kind =
                roll < 0.28
                  ? "person"
                  : staticKinds[Math.floor(Math.random() * staticKinds.length)];
            } else if (s.score < 260) {
              const bikeChance = 0.16 + ((s.score - 140) / 120) * 0.1;
              if (roll < bikeChance) {
                kind = "bike";
              } else if (roll < bikeChance + 0.25) {
                kind = "person";
              } else {
                kind = staticKinds[Math.floor(Math.random() * staticKinds.length)];
              }
            } else if (s.score < 400) {
              const vehicleChance = 0.26 + ((s.score - 260) / 140) * 0.1;
              if (roll < vehicleChance) {
                kind = Math.random() < 0.45 ? "bike" : "moto";
              } else if (roll < vehicleChance + 0.22) {
                kind = "person";
              } else {
                kind = staticKinds[Math.floor(Math.random() * staticKinds.length)];
              }
            } else {
              const vehicleChance = Math.min(
                0.48,
                0.36 + (s.score - 400) * 0.0005,
              );
              if (roll < vehicleChance) {
                const vRoll = Math.random();
                kind = vRoll < 0.22 ? "bike" : vRoll < 0.56 ? "moto" : "car";
              } else if (roll < vehicleChance + 0.2) {
                kind = "person";
              } else {
                kind = staticKinds[Math.floor(Math.random() * staticKinds.length)];
              }
            }

            const widthMap: Record<ObstacleKind, number> = {
              cone: 14,
              hydrant: 14,
              bin: 16,
              person: 18,
              bike: 34,
              moto: 40,
              car: 64,
            };
            const heightMap: Record<ObstacleKind, number> = {
              cone: 16,
              hydrant: 20,
              bin: 20,
              person: 42,
              bike: 42,
              moto: 44,
              car: 32,
            };
            const speedMap: Record<ObstacleKind, number> = {
              cone: 0,
              hydrant: 0,
              bin: 0,
              person: 0.2,
              bike: 1.4,
              moto: 2.1,
              car: 2.8,
            };

            const spawnX = width + 10;
            const newSpeed = s.speed + speedMap[kind];
            const prev = s.obstacles[s.obstacles.length - 1];
            const minArrivalGapFrames = 30;
            let canSpawn = true;

            if (prev) {
              const prevSpeed = s.speed + prev.extraSpeed;
              const prevClearFrames = (prev.x + prev.width - PLAYER_X) / prevSpeed;
              const newArriveFrames = (spawnX - (PLAYER_X + 20)) / newSpeed;
              const arrivalGapFrames = newArriveFrames - prevClearFrames;

              // Prevent fast vehicles from catching up to slower obstacles near the player
              if (
                arrivalGapFrames < minArrivalGapFrames ||
                prev.x + prev.width > spawnX - 48
              ) {
                canSpawn = false;
                const neededDelay = Math.ceil(minArrivalGapFrames - arrivalGapFrames);
                s.spawnTimer = Math.max(8, Math.min(24, neededDelay));
              }
            }

            if (canSpawn) {
              s.obstacles.push({
                x: spawnX,
                width: widthMap[kind],
                height: heightMap[kind],
                kind,
                extraSpeed: speedMap[kind],
              });
              s.spawnTimer = Math.floor(46 + Math.random() * 48 - s.speed * 2);
            }
          }

          for (let i = s.obstacles.length - 1; i >= 0; i--) {
            const obs = s.obstacles[i];
            obs.x -= s.speed + obs.extraSpeed;
            if (obs.x + obs.width < -16) {
              s.obstacles.splice(i, 1);
              continue;
            }

            const isVehicle =
              obs.kind === "bike" || obs.kind === "moto" || obs.kind === "car";
            const playerLeft = s.playerX + 5;
            const playerRight = s.playerX + 19;
            const playerBottom = CANVAS_HEIGHT - GROUND_OFFSET + s.playerY;
            const obsTop = CANVAS_HEIGHT - GROUND_OFFSET - obs.height + 3;

            // Vehicles brake just in front of the pet if on collision course!
            const triggerX = isVehicle ? obs.x - 10 : obs.x + 2;

            if (
              playerRight > triggerX &&
              playerLeft < obs.x + obs.width - 2 &&
              playerBottom > obsTop
            ) {
              s.reactionFrame = 0;
              s.smokePuffs = [];
              if (isVehicle) {
                s.status = "braking";
                s.gameOverReason = "vehicle";
                // Give the vehicle a short skid distance before stopping in front of the pet
                obs.x = Math.max(obs.x, s.playerX + 35);
                const wheelOffsets = getVehicleWheelOffsets(obs.kind);
                const groundY = CANVAS_HEIGHT - GROUND_OFFSET;
                for (const wx of wheelOffsets) {
                  for (let p = 0; p < 2; p++) {
                    s.smokePuffs.push({
                      x: obs.x + wx + Math.random() * 3,
                      y: groundY - 2 - Math.random() * 2,
                      vx: 0.65 + Math.random() * 1.0,
                      vy: -0.05 - Math.random() * 0.2,
                      size: 3 + Math.random() * 2.5,
                      life: 1,
                    });
                  }
                }
              } else {
                s.status = "whoops";
                s.gameOverReason = "static";
                s.playerVy = -4.6; // Funny startled hop!
              }

              const finalScore = Math.floor(s.score);
              if (finalScore > highScoreRef.current) {
                highScoreRef.current = finalScore;
                setHighScore(finalScore);
                try {
                  localStorage.setItem("footer-city-hi", String(finalScore));
                } catch {
                  // Ignore storage errors
                }
              }
            }
          }
        }
      } else if (s.status === "whoops") {
        s.reactionFrame += 1;
        s.playerVy += GRAVITY;
        s.playerY += s.playerVy;
        if (s.playerY >= 0) {
          s.playerY = 0;
          s.playerVy = 0;
        }
        if (s.reactionFrame >= 28) {
          s.status = "gameover";
        }
      } else if (s.status === "braking") {
        s.reactionFrame += 1;
        s.playerY *= 0.85;
        if (Math.abs(s.playerY) < 0.5) s.playerY = 0;

        // Skid the braking vehicle to a halt & emit low smoke from its wheels
        if (s.reactionFrame <= 12) {
          const brakingObs = s.obstacles.find(
            (o) =>
              (o.kind === "bike" || o.kind === "moto" || o.kind === "car") &&
              o.x >= s.playerX,
          );
          if (brakingObs) {
            brakingObs.x = Math.max(s.playerX + 25, brakingObs.x - 1.1);
            if (s.reactionFrame % 2 === 0) {
              const wheelOffsets = getVehicleWheelOffsets(brakingObs.kind);
              const groundY = CANVAS_HEIGHT - GROUND_OFFSET;
              for (const wx of wheelOffsets) {
                s.smokePuffs.push({
                  x: brakingObs.x + wx + 1,
                  y: groundY - 2 - Math.random() * 1.5,
                  vx: 0.7 + Math.random() * 1.1,
                  vy: -0.04 - Math.random() * 0.22,
                  size: 2.5 + Math.random() * 2.5,
                  life: 1,
                });
              }
            }
          }
        }

        for (const puff of s.smokePuffs) {
          puff.x += puff.vx;
          puff.y += puff.vy;
          puff.vx *= 0.96;
          puff.size += 0.08;
          puff.life = Math.max(0, puff.life - 0.028);
        }
        if (s.reactionFrame >= 32) {
          s.status = "gameover";
        }
      }

      ctx.clearRect(0, 0, width, CANVAS_HEIGHT);
      if (s.planeTimer <= 0) {
        drawAirplane(s.planeX, s.planeY, s.legFrame);
      }
      drawSkyline();
      drawBtsLayer(s.btsTrackOffset, s.btsX);

      const groundY = CANVAS_HEIGHT - GROUND_OFFSET;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
      for (let gx = -s.roadOffset; gx < width; gx += 28) {
        ctx.fillRect(gx, groundY + 9, 12, 2);
      }

      for (const obs of s.obstacles) {
        drawObstacle(obs);
      }

      if (s.status === "intro") {
        const dogX = characterRef.current === "dog" ? s.playerX : s.otherCharX;
        if (characterRef.current === "cat") {
          drawDog(s.otherCharX, 0, s.legFrame + 3, false);
        } else {
          const catHop =
            s.introFrame >= 14 && s.introFrame <= 28
              ? -Math.sin(((s.introFrame - 14) / 14) * Math.PI) * 10
              : 0;
          drawCat(s.otherCharX, catHop, s.legFrame * 1.35, false);
        }

        // Bark effect ("WOOF!" / "โฮ่ง!") during Beat 1 of intro
        if (s.introFrame <= 40) {
          const barkY = CANVAS_HEIGHT - GROUND_OFFSET - PLAYER_SIZE - 6;
          ctx.fillStyle = "#fb7185";
          ctx.font =
            "700 10px ui-monospace, SFMono-Regular, Menlo, system-ui, sans-serif";
          ctx.textAlign = "left";
          ctx.fillText(
            localeRef.current === "th" ? "โฮ่ง!" : "WOOF!",
            dogX + 18,
            barkY,
          );
          ctx.fillRect(dogX + 26, barkY + 6, 4, 1.5);
          ctx.fillRect(dogX + 25, barkY + 9, 5, 1.5);
        }
      }

      // Render tire skid marks & braking smoke puffs from wheels
      if (
        (s.status === "braking" || s.status === "gameover") &&
        s.gameOverReason === "vehicle"
      ) {
        const brakingObs = s.obstacles.find(
          (o) =>
            (o.kind === "bike" || o.kind === "moto" || o.kind === "car") &&
            o.x >= s.playerX,
        );
        if (brakingObs) {
          const wheelOffsets = getVehicleWheelOffsets(brakingObs.kind);
          ctx.fillStyle = "rgba(18, 19, 24, 0.55)";
          for (const wx of wheelOffsets) {
            ctx.fillRect(brakingObs.x + wx, groundY - 1, 10, 2);
          }
        }
      }
      for (const puff of s.smokePuffs) {
        if (puff.life <= 0) continue;
        ctx.fillStyle = `rgba(220, 219, 227, ${(puff.life * 0.65).toFixed(2)})`;
        ctx.fillRect(
          puff.x - puff.size / 2,
          puff.y - puff.size / 2,
          puff.size,
          puff.size * 0.75,
        );
      }

      const isStartled =
        s.status === "whoops" || s.status === "braking" || s.status === "gameover";

      if (characterRef.current === "cat") {
        drawCat(s.playerX, s.playerY, s.legFrame, isStartled);
      } else {
        drawDog(s.playerX, s.playerY, s.legFrame, isStartled);
      }

      // Funny startled "!" above pet + "SKRRRT!" on vehicle brake
      if (isStartled) {
        const exY = CANVAS_HEIGHT - GROUND_OFFSET - PLAYER_SIZE + s.playerY - 6;
        ctx.fillStyle = "#fb7185";
        ctx.font = "700 11px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.textAlign = "center";
        ctx.fillText("!", s.playerX + 18, exY);
        if (s.gameOverReason === "vehicle" && s.reactionFrame < 26) {
          ctx.textAlign = "left";
          ctx.fillStyle = "#dcdbe3";
          ctx.font =
            "700 9px ui-monospace, SFMono-Regular, Menlo, system-ui, sans-serif";
          ctx.fillText(
            localeRef.current === "th" ? "เอี๊ยดด!" : "SKRRRT!",
            s.playerX + 30,
            CANVAS_HEIGHT - GROUND_OFFSET - 26,
          );
        }
      }

      const isThai = localeRef.current === "th";
      ctx.font =
        "600 11px ui-monospace, SFMono-Regular, Menlo, system-ui, sans-serif";
      ctx.textAlign = "right";
      const currentScore = String(Math.floor(s.score)).padStart(4, "0");
      const bestScore = String(highScoreRef.current).padStart(4, "0");
      ctx.fillStyle = "#a8a7b5";
      ctx.fillText(`HI ${bestScore}  ${currentScore}`, width - 10, 18);

      if (s.status === "ready") {
        ctx.textAlign = "center";
        ctx.fillStyle = "#a8a7b5";
        ctx.fillText(
          isThai ? "แตะหรือกด SPACE เพื่อเริ่ม" : "TAP OR PRESS SPACE TO START",
          width / 2,
          38,
        );
      } else if (s.status === "gameover") {
        ctx.textAlign = "center";
        ctx.fillStyle = "#fb7185";
        ctx.font =
          "700 11px ui-monospace, SFMono-Regular, Menlo, system-ui, sans-serif";
        ctx.fillText(
          s.gameOverReason === "vehicle"
            ? isThai
              ? "เกือบไปแล้ว!"
              : "PHEW! CLOSE CALL"
            : isThai
              ? "อุ๊ย! ชนเข้าให้"
              : "WHOOPS!",
          width / 2,
          34,
        );
        ctx.fillStyle = "#a8a7b5";
        ctx.font =
          "600 10px ui-monospace, SFMono-Regular, Menlo, system-ui, sans-serif";
        ctx.fillText(
          isThai ? "แตะหรือกด SPACE เพื่อเล่นใหม่" : "TAP OR SPACE TO RETRY",
          width / 2,
          49,
        );
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [selectedCharacter]);

  const isExpanded = selectedCharacter !== null;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "var(--responsive-width-m, 64rem)",
      }}
    >
      {/* Top Bar: Copyright (Left) + Social Links & Bonus Game Selector (Right) */}
      <div
        className="site-footer-top"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        {headerLeft}
        <div
          className="site-footer-actions"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "12px",
            marginLeft: "auto",
            flexWrap: "wrap",
          }}
        >
          {headerRight}
          {headerRight && (
            <span
              aria-hidden="true"
              style={{
                width: "1px",
                height: "16px",
                background: "rgba(255, 255, 255, 0.14)",
              }}
            />
          )}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: "var(--static-space-8)",
            }}
          >
            {(["dog", "cat"] as const).map((char) => {
              const isActive = selectedCharacter === char;
              const tooltipLabel = char === "dog" ? "Dog Run" : "Cat Run";
              const ariaLabel =
                locale === "th"
                  ? char === "dog"
                    ? "เล่นเป็นน้องหมา"
                    : "เล่นเป็นน้องแมว"
                  : char === "dog"
                    ? "Play as Dog"
                    : "Play as Cat";
              return (
                <span
                  key={char}
                  className="has-tooltip"
                  style={{ display: "inline-flex" }}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectCharacter(char)}
                    aria-label={ariaLabel}
                    aria-pressed={isActive}
                    className="runner-btn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "28px",
                      height: "28px",
                      padding: 0,
                      border: "none",
                      background: "transparent",
                      opacity: selectedCharacter && !isActive ? 0.45 : 1,
                      cursor: "pointer",
                      transition: "opacity 0.15s ease",
                    }}
                  >
                    <CharacterIcon type={char} />
                  </button>
                  <span className="tooltip-bubble">{tooltipLabel}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Auto-sliding expandable City Runner Canvas */}
      <div
        ref={expandWrapperRef}
        onTransitionEnd={(e) => {
          if (e.propertyName === "max-height" && isExpanded) {
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            });
          }
        }}
        style={{
          maxHeight: isExpanded ? `${CANVAS_HEIGHT + 22}px` : "0px",
          opacity: isExpanded ? 1 : 0,
          overflow: "hidden",
          marginTop: isExpanded ? "10px" : "0px",
          marginBottom: isExpanded ? "10px" : "0px",
          transition:
            "max-height 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease, margin-top 0.25s ease, margin-bottom 0.25s ease",
        }}
      >
        {isExpanded && (
          <canvas
            ref={canvasRef}
            tabIndex={0}
            onPointerDown={(e) => {
              e.currentTarget.focus();
              startOrJump();
            }}
            onPointerUp={releaseJump}
            onPointerCancel={releaseJump}
            onPointerLeave={releaseJump}
            aria-label={
              locale === "th"
                ? `เกม City Runner (${selectedCharacter === "dog" ? "หมา" : "แมว"})${highScore > 0 ? `, คะแนนสูงสุด ${highScore}` : ""}`
                : `City Runner game (${selectedCharacter})${highScore > 0 ? `, high score ${highScore}` : ""}`
            }
            style={{
              display: "block",
              width: "100%",
              height: `${CANVAS_HEIGHT}px`,
              borderRadius: "var(--radius-m)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              background: "rgba(255, 255, 255, 0.02)",
              cursor: "pointer",
              outline: "none",
              touchAction: "manipulation",
            }}
          />
        )}
      </div>
    </div>
  );
}
