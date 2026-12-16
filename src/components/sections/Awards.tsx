
import type { ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface Award {
  publisher: string;
  logo: ReactNode;
  awards: string[];
}

export interface AwardsProps {
  title?: string;
  items?: Award[];
  viewAwardsHref?: string;
  transferHref?: string;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/* Feature icons                                                              */
/* -------------------------------------------------------------------------- */

const ICON_CLASS = "h-9 w-9 text-[#3B82F6]";

function TransparencyIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={ICON_CLASS}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20s6-11 16-11 16 11 16 11-6 11-16 11S4 20 4 20Z" />
      <circle cx="20" cy="20" r="5" />
      <circle cx="20" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}

function StrategyIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={ICON_CLASS}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 33V7M5 33h30" />
      <path d="m10 26 8-9 6 5 11-13" />
      <path d="M27 9h8v8" />
    </svg>
  );
}

function ExperienceIcon() {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={ICON_CLASS}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="5" y="8" width="30" height="24" rx="3" />
      <path d="M5 15h30M12 23h8M12 27h13" />
      <circle cx="29" cy="23" r="2" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Default content                                                            */
/* -------------------------------------------------------------------------- */

const DEFAULT_ITEMS: Award[] = [
  {
    publisher: "Transparency",
    logo: <TransparencyIcon />,
    awards: [
      "Clear information",
      "A more informed investment journey",
    ],
  },
  {
    publisher: "Investment Approach",
    logo: <StrategyIcon />,
    awards: [
      "Explore investment opportunities",
      "Make informed financial decisions",
    ],
  },
  {
    publisher: "Client Experience",
    logo: <ExperienceIcon />,
    awards: [
      "A straightforward experience",
      "Designed around your financial goals",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Arrow                                                                      */
/* -------------------------------------------------------------------------- */

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4.25 2 4 4-4 4" />
    </svg>
  );
}

const linkClass =
  "group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#3B82F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function Awards({
  title = "A Better Way to Approach Your Financial Future.",
  items = DEFAULT_ITEMS,
  viewAwardsHref = "#about",
  transferHref = "#how-it-works",
  className = "",
}: AwardsProps) {
  return (
    <section
      aria-labelledby="awards-heading"
      className={`w-full bg-[#15181e] font-sans text-white antialiased ${className}`}
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

        {/* Section heading */}

        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3B82F6] sm:text-sm">
            The AvendCrest Difference
          </p>

          <h2
            id="awards-heading"
            className="mt-5 text-balance text-[29px] font-semibold leading-[1.2] tracking-tight sm:text-4xl lg:text-[46px]"
          >
            {title}
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
            Explore a more considered approach to investing, with an emphasis
            on clarity, informed decisions and a better client experience.
          </p>
        </div>

        {/* Feature cards */}

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-3 lg:gap-7">
          {items.map((item, index) => (
            <li
              key={item.publisher}
              className="group relative flex min-h-[240px] flex-col items-start border border-white/[0.08] bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)] sm:min-h-[260px] sm:p-8"
            >
              {/* Top accent */}

              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6] via-[#D91222] to-transparent opacity-70" />

              {/* Icon */}

              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] transition-colors group-hover:bg-white/[0.08]">
                {item.logo}
              </div>

              {/* Content */}

              <div className="mt-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  0{index + 1}
                </p>

                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-[22px]">
                  {item.publisher}
                </h3>

                <ul className="mt-3 space-y-2">
                  {item.awards.map((description) => (
                    <li
                      key={description}
                      className="text-sm leading-6 text-white/55"
                    >
                      {description}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        {/* Bottom links */}

        <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:mt-14 sm:flex-row sm:gap-10">
          <a href={viewAwardsHref} className={linkClass}>
            Discover AvendCrest
            <ArrowRight />
          </a>

          <span className="hidden h-5 w-px bg-white/15 sm:block" />

          <a href={transferHref} className={linkClass}>
            How It Works
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
