
export interface HeroProps {
  onGetStarted?: () => void;
  disclosureHref?: string;
  className?: string;
}

export default function Hero({
  onGetStarted,
  disclosureHref = "#",
  className = "",
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className={`relative w-full overflow-hidden bg-[#15181e] font-sans text-white antialiased ${className}`}
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#263b5b]/20 blur-[120px]" />

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0f1115]/60 to-transparent" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 pb-12 pt-16 text-center sm:px-8 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24">

        {/* Eyebrow */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-[#D91222]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70 sm:text-xs">
            Welcome to AvendCrest
          </span>
        </div>

        {/* Main heading */}
        <h1
          id="hero-heading"
          className="max-w-[1000px] text-balance text-[36px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-5xl sm:tracking-[-2px] lg:text-[68px] lg:leading-[1.08]"
        >
          Invest Smarter.
          <br className="hidden sm:block" />{" "}
          <span className="text-white">
            Build Your Financial
          </span>{" "}
          <span className="text-[#D91222]">
            Future.
          </span>
        </h1>

        {/* Supporting text */}
        <p className="mt-7 max-w-[760px] text-balance text-[15px] leading-[1.8] text-white/65 sm:mt-8 sm:text-lg sm:leading-[1.85] lg:text-[20px]">
          Discover investment opportunities and take a more informed approach
          to managing your financial journey with AvendCrest.
        </p>

        {/* CTA */}
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row">
          <button
            type="button"
            onClick={onGetStarted}
            className="inline-flex h-12 w-full max-w-[280px] items-center justify-center gap-3 bg-[#D91222] px-8 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#EF1A2C] hover:shadow-[0_8px_30px_rgba(217,18,34,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
          >
            Get Started

            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
            </svg>
          </button>

          <a
            href="#investment-plans"
            className="inline-flex h-12 w-full max-w-[280px] items-center justify-center border border-white/20 px-8 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 sm:w-auto"
          >
            Explore Investments
          </a>
        </div>

        {/* Disclosure */}
        {/* <a
          href={disclosureHref}
          className="mt-9 text-xs text-white/45 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white/80 sm:mt-11"
        >
          Important Information & Disclosures
        </a> */}

      </div>
    </section>
  );
}
