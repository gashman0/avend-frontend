
import React from "react";

export interface GetStartedProps {
  backgroundSrc?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  onGetStarted?: () => void;
  className?: string;
}

const GetStarted: React.FC<GetStartedProps> = ({
  backgroundSrc,
  title = "Take the Next Step With AvendCrest.",
  description = "Explore investment opportunities, access your account tools, and take a more informed approach to managing your financial journey.",
  buttonText = "Get Started",
  onGetStarted,
  className = "",
}) => {
  return (
    <section
      className={`relative isolate overflow-hidden bg-[#0f1115] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36 ${className}`}
    >
      {/* Background image */}
      {backgroundSrc && (
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: `url("${backgroundSrc}")` }}
          aria-hidden="true"
        />
      )}

      {/* Dark overlays */}
      <div className="absolute inset-0 -z-10 bg-[#0f1115]/85" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f1115] via-[#0f1115]/90 to-[#0f1115]/60" />

      {/* Ambient accents */}
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-[#D91222]/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#3B82F6]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-5xl text-center">
        <span className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D91222]">
          <span className="h-px w-7 bg-[#D91222]" />
          Your Next Chapter
          <span className="h-px w-7 bg-[#D91222]" />
        </span>

        <h2 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#ADAEB0] sm:text-base sm:leading-8">
          {description}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {onGetStarted ? (
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-md bg-[#D91222] px-9 py-4 text-sm font-semibold text-white shadow-lg shadow-[#D91222]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#b80f1d] hover:shadow-[#D91222]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              {buttonText}
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          ) : (
            <a
              href="/register"
              className="inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-md bg-[#D91222] px-9 py-4 text-sm font-semibold text-white shadow-lg shadow-[#D91222]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#b80f1d] hover:shadow-[#D91222]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              {buttonText}
              <span className="text-xl">→</span>
            </a>
          )}
        </div>

        <p className="mt-6 text-xs leading-6 text-[#777d87]">
          Investment opportunities involve risk. Review all relevant
          information and terms before making a decision.
        </p>
      </div>
    </section>
  );
};

export default GetStarted;
