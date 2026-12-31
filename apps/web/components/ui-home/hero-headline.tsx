"use client";

import {
  AnimatePresence,
  motion,
  type Transition,
  useInView,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/** What the library makes, each with two pictures of the real thing. */
const MADE = [
  { label: "landing pages", pictures: ["site-1", "site-2"] },
  { label: "dashboards", pictures: ["dashboard-1", "dashboard-2"] },
  { label: "charts", pictures: ["chart-1", "chart-2"] },
  { label: "AI interfaces", pictures: ["ai-1", "ai-2"] },
];

/** Agents that install from the library, as the MCP setup lists them. */
const AGENTS = [
  { label: "Claude", light: "/logos/claude.svg" },
  {
    label: "Cursor",
    light: "/logos/cursor-light.svg",
    dark: "/logos/cursor-dark.svg",
  },
  {
    label: "Codex",
    light: "/logos/openai-light.svg",
    dark: "/logos/openai-dark.svg",
  },
  { label: "VS Code", light: "/logos/stack/vscode.svg" },
];

/** One beat. The first pill turns on every second, the other between them. */
const BEAT_MS = 1200;

const EASE = [0.22, 0.75, 0.18, 1] as const;
const RESIZE: Transition = { type: "spring", duration: 0.55, bounce: 0.16 };
const STILL: Transition = { duration: 0 };

function next<T>(list: T[], index: number) {
  return list[(index + 1) % list.length] as T;
}

/** Two small pictures, one tucked behind the other. */
function Pictures({ names }: { names: string[] }) {
  return (
    <span className="mr-[0.16em] grid w-[1.32em] shrink-0 place-items-center">
      {names.map((name, index) => (
        <Image
          alt=""
          className={cn(
            "col-start-1 row-start-1 h-[0.8em] w-[1.12em] rounded-[0.15em] border-[0.045em] border-white object-cover shadow-[0_0.03em_0.14em_rgb(0_0_0/0.22)] transition-transform duration-500 ease-(--ui-ease)",
            index === 0
              ? "-translate-x-[0.09em] -translate-y-[0.05em] -rotate-11 group-hover:-translate-x-[0.17em] group-hover:-translate-y-[0.1em] group-hover:-rotate-17"
              : "translate-x-[0.1em] translate-y-[0.06em] rotate-8 group-hover:translate-x-[0.15em] group-hover:translate-y-[0.09em] group-hover:rotate-13",
          )}
          height={142}
          key={name}
          preload={name.startsWith("site")}
          src={`/images/ui-home/hero/${name}.webp`}
          unoptimized
          width={200}
        />
      ))}
    </span>
  );
}

function AgentLogo({ light, dark }: { light: string; dark?: string }) {
  const className = "size-full object-contain";
  return (
    <span className="mr-[0.2em] ml-[0.1em] block size-[0.74em] shrink-0 transition-transform duration-500 ease-(--ui-ease) group-hover:-rotate-8 group-hover:scale-108">
      <Image
        alt=""
        className={cn(className, dark && "dark:hidden")}
        height={48}
        src={light}
        unoptimized
        width={48}
      />
      {dark ? (
        <Image
          alt=""
          className={cn(className, "hidden dark:block")}
          height={48}
          src={dark}
          unoptimized
          width={48}
        />
      ) : null}
    </span>
  );
}

/**
 * A word on a soft pill. When it changes, the old one lifts away in a blur,
 * the new one rises into place, and the pill and the words around it slide to
 * the new width. A click changes it by hand.
 */
function Switch({
  label,
  upcoming,
  onSwitch,
  onHold,
  still,
  children,
}: {
  label: string;
  /** What a click changes it to. */
  upcoming: string;
  onSwitch: () => void;
  /** Called with true while the pointer or the keyboard is on the pill. */
  onHold: (held: boolean) => void;
  still: boolean;
  children: ReactNode;
}) {
  return (
    <motion.button
      aria-label={`${label}. Show ${upcoming}`}
      className="group relative flex cursor-pointer items-center bg-(--surface-strong) outline-none transition-colors hover:bg-[color-mix(in_oklab,var(--surface-strong),var(--foreground)_7%)] focus-visible:ring-2 focus-visible:ring-ring"
      layout
      onBlur={() => onHold(false)}
      onClick={onSwitch}
      onFocus={(event) => onHold(event.target.matches(":focus-visible"))}
      onPointerEnter={(event) => onHold(event.pointerType === "mouse")}
      onPointerLeave={() => onHold(false)}
      style={{ borderRadius: 999 }}
      transition={still ? STILL : RESIZE}
      type="button"
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          animate={{
            opacity: 1,
            y: "0%",
            filter: "blur(0px)",
            transition: still
              ? STILL
              : { delay: 0.075, duration: 0.37, ease: EASE },
          }}
          className="flex items-center whitespace-nowrap py-[0.07em] pr-[0.34em] pl-[0.2em]"
          exit={{
            opacity: 0,
            y: "-20%",
            filter: "blur(6px)",
            transition: still ? STILL : { duration: 0.22, ease: EASE },
          }}
          initial={{ opacity: 0, y: "22%", filter: "blur(6px)" }}
          key={label}
          layout="position"
          transition={still ? STILL : RESIZE}
        >
          {children}
          {label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

const lineClassName =
  "flex items-center justify-center gap-[0.22em] whitespace-nowrap animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 ease-out motion-reduce:animate-none";

/**
 * The home page's headline: "Ship landing pages by asking Claude", where
 * what you ship and the agent you ask keep changing. It stands still
 * off screen, under the pointer, and for people who ask for less motion.
 */
export function HeroHeadline({ className }: { className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion() ?? false;
  const [made, setMade] = useState(0);
  const [agent, setAgent] = useState(0);
  const [isHeld, setIsHeld] = useState(false);

  const isPlaying = isInView && !still && !isHeld;

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    let beat = 0;
    const timer = setInterval(() => {
      beat += 1;
      if (beat % 2 === 0) {
        setMade((index) => (index + 1) % MADE.length);
      }
      if (beat % 4 === 3) {
        setAgent((index) => (index + 1) % AGENTS.length);
      }
    }, BEAT_MS);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const thing = MADE[made] ?? next(MADE, -1);
  const helper = AGENTS[agent] ?? next(AGENTS, -1);
  const slide = still ? STILL : RESIZE;

  return (
    <h1 className={className} ref={ref}>
      <span className={lineClassName}>
        <motion.span layout="position" transition={slide}>
          Ship
        </motion.span>{" "}
        <Switch
          label={thing.label}
          onHold={setIsHeld}
          onSwitch={() => setMade((index) => (index + 1) % MADE.length)}
          still={still}
          upcoming={next(MADE, made).label}
        >
          <Pictures names={thing.pictures} />
        </Switch>
      </span>{" "}
      <span className={cn(lineClassName, "mt-[0.2em] delay-100")}>
        <motion.span layout="position" transition={slide}>
          by asking
        </motion.span>{" "}
        <Switch
          label={helper.label}
          onHold={setIsHeld}
          onSwitch={() => setAgent((index) => (index + 1) % AGENTS.length)}
          still={still}
          upcoming={next(AGENTS, agent).label}
        >
          <AgentLogo dark={helper.dark} light={helper.light} />
        </Switch>
      </span>
    </h1>
  );
}
