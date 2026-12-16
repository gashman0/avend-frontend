
import { useId, type ReactNode } from "react";

export interface HeroBackdropProps {
  children?: ReactNode;
  className?: string;
}

interface Streak {
  y: number;
  color: string;
  width: number;
  opacity: number;
}

const STREAKS: Streak[] = [
  { y: 245, color: "#3478E5", width: 2, opacity: 0.4 },
  { y: 300, color: "#FFFFFF", width: 1.5, opacity: 0.35 },
  { y: 350, color: "#8C2636", width: 18, opacity: 0.4 },
  { y: 385, color: "#D91222", width: 10, opacity: 0.8 },
  { y: 415, color: "#FF4654", width: 3, opacity: 0.9 },
  { y: 445, color: "#FFFFFF", width: 1.5, opacity: 0.6 },
  { y: 480, color: "#D91222", width: 8, opacity: 0.75 },
  { y: 520, color: "#3B82F6", width: 2.5, opacity: 0.5 },
  { y: 565, color: "#FFFFFF", width: 1, opacity: 0.35 },
  { y: 615, color: "#7A2CFF", width: 2, opacity: 0.3 },
];

const CENTER_Y = 450;
const REACH = 820;

function StreakPaths({
  blurId,
  softId,
}: {
  blurId: string;
  softId: string;
}) {
  return (
    <>
      {STREAKS.map((streak, index) => {
        const endY =
          CENTER_Y + (streak.y - CENTER_Y) * 0.22;

        const path = `
          M0 ${streak.y}
          C ${REACH * 0.35} ${streak.y},
            ${REACH * 0.7} ${endY + (streak.y - endY) * 0.2},
            ${REACH} ${endY}
        `;

        return (
          <path
            key={index}
            d={path}
            fill="none"
            stroke={streak.color}
            strokeWidth={streak.width}
            strokeLinecap="round"
            opacity={streak.opacity}
            filter={`url(#${
              streak.width > 6 ? blurId : softId
            })`}
          />
        );
      })}
    </>
  );
}

export default function HeroBackdrop({
  children,
  className = "",
}: HeroBackdropProps) {
  const uid = useId().replace(/:/g, "");

  const fade = `fade-${uid}`;
  const blur = `blur-${uid}`;
  const soft = `soft-${uid}`;
  const mask = `mask-${uid}`;

  return (
    <section
      className={`relative isolate w-full overflow-hidden bg-[#15181e] ${className}`}
    >
      {/* Background atmosphere */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Blue ambient lighting */}

        <div className="absolute left-1/2 top-[40%] h-[420px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#263F65]/20 blur-[130px]" />

        {/* Red ambient lighting */}

        <div className="absolute left-1/2 top-[58%] h-[180px] w-[500px] -translate-x-1/2 rounded-full bg-[#D91222]/[0.07] blur-[100px]" />

        {/* Bottom darkness */}

        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#0f1115]/90" />

        {/* Light streak SVG */}

        <svg
          className="absolute left-1/2 top-[55%] h-[125%] w-[max(100%,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-60 sm:opacity-80 lg:opacity-100"
          viewBox="0 0 1920 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient
              id={fade}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2={REACH}
              y2="0"
            >
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.45" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="0.85" stopColor="#fff" stopOpacity="1" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>

            <filter
              id={blur}
              x="-10%"
              y="-200%"
              width="120%"
              height="500%"
            >
              <feGaussianBlur stdDeviation="7" />
            </filter>

            <filter
              id={soft}
              x="-10%"
              y="-200%"
              width="120%"
              height="500%"
            >
              <feGaussianBlur stdDeviation="0.8" />
            </filter>

            <mask
              id={mask}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width={REACH}
              height="900"
            >
              <rect
                width={REACH}
                height="900"
                fill={`url(#${fade})`}
              />
            </mask>
          </defs>

          {/* Left streaks */}

          <g mask={`url(#${mask})`}>
            <StreakPaths blurId={blur} softId={soft} />
          </g>

          {/* Mirrored right streaks */}

          <g
            transform="translate(1920 0) scale(-1 1)"
            mask={`url(#${mask})`}
          >
            <StreakPaths blurId={blur} softId={soft} />
          </g>
        </svg>

        {/* Side vignette */}

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#15181e_0%,transparent_14%,transparent_86%,#15181e_100%)]" />

        {/* Top fade */}

        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#15181e] to-transparent" />

        {/* Bottom fade */}

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#15181e] to-transparent" />
      </div>

      {/* Foreground content */}

      <div className="relative mx-auto flex min-h-[360px] w-full max-w-[1500px] items-center justify-center px-4 py-10 sm:min-h-[480px] sm:px-8 sm:py-14 lg:min-h-[720px] lg:px-10 lg:py-20">
        {children}
      </div>
    </section>
  );
}
