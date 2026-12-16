
import React from "react";

export interface FinancialStrengthStat {
  value: string;
  label: string;
  description?: string;
}

export interface FinancialStrengthProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  stats?: FinancialStrengthStat[];
  className?: string;
}

const defaultStats: FinancialStrengthStat[] = [
  {
    value: "01",
    label: "Transparency",
    description:
      "Clear information about investment options, fees, and applicable terms.",
  },
  {
    value: "02",
    label: "Account visibility",
    description:
      "Access your account information and review your investment activity.",
  },
  {
    value: "03",
    label: "Responsible decisions",
    description:
      "Understand the risks and make decisions based on your own financial goals.",
  },
];

const FinancialStrength: React.FC<FinancialStrengthProps> = ({
  eyebrow = "The AvendCrest Standard",
  title = "Built Around Transparency and Accountability.",
  description = "Trust is earned through clear communication, responsible practices, and access to the information needed to make informed decisions. We aim to make your experience straightforward at every step.",
  stats = defaultStats,
  className = "",
}) => {
  return (
    <section
      className={`relative overflow-hidden bg-[#15181e] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 ${className}`}
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D91222]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#3B82F6]/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        {/* Main content */}
        <div>
          <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            <span className="h-px w-7 bg-[#D91222]" />
            {eyebrow}
          </span>

          <h2 className="max-w-xl text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
            {description}
          </p>

          <div className="mt-9 flex items-center gap-3">
            <span className="h-10 w-1 rounded-full bg-[#D91222]" />
            <p className="max-w-md text-sm leading-6 text-white/80">
              Understand what you're investing in, the terms that apply,
              and the risks involved.
            </p>
          </div>
        </div>

        {/* Information cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat, index) => (
            <article
              key={`${stat.label}-${index}`}
              className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#1c2635] to-[#11151c] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-7 ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-[70px] ${
                  index === 1 ? "bg-[#3B82F6]/10" : "bg-[#D91222]/10"
                }`}
              />

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777d87]">
                    AvendCrest
                  </span>

                  <span className="text-sm font-medium text-[#D91222]">
                    {stat.value}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  {stat.label}
                </h3>

                {stat.description && (
                  <p className="mt-3 max-w-md text-sm leading-6 text-[#ADAEB0]">
                    {stat.description}
                  </p>
                )}

                <div className="mt-7 h-px w-full bg-white/[0.08]">
                  <div
                    className={`h-px w-1/4 transition-all duration-500 group-hover:w-1/2 ${
                      index === 1 ? "bg-[#3B82F6]" : "bg-[#D91222]"
                    }`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Risk notice */}
      <div className="relative mx-auto mt-14 max-w-7xl border-t border-white/[0.08] pt-6">
        <p className="max-w-4xl text-xs leading-6 text-[#777d87]">
          All investments involve risk, and losses are possible. Past
          performance does not guarantee future results. Review the
          relevant investment documentation and terms before committing
          funds.
        </p>
      </div>
    </section>
  );
};

export default FinancialStrength;
