
import React from "react";

export interface RateCard {
  intro: string;
  currency?: string;
  rate: string;
  description: string[];
  linkLabel: string;
  href: string;
}

export interface RateCardsProps {
  title?: string;
  cards?: RateCard[];
  className?: string;
}

const defaultCards: RateCard[] = [
  {
    intro: "Investment opportunities",
    rate: "",
    description: [
      "Explore investment options designed around different financial goals.",
      "Review the available plans and their terms before getting started.",
    ],
    linkLabel: "Explore opportunities",
    href: "/#investment-plans",
  },
  {
    intro: "Portfolio management",
    rate: "",
    description: [
      "Keep your investment activity and portfolio information organised.",
      "Access your dashboard to follow your account activity.",
    ],
    linkLabel: "View your portfolio",
    href: "/portfolio",
  },
  // {
  //   intro: "Digital assets",
  //   rate: "",
  //   description: [
  //     "Explore supported digital asset options and available features.",
  //     "Review applicable terms, fees, and risks before participating.",
  //   ],
  //   linkLabel: "Explore digital assets",
  //   href: "/digital-assets",
  // },
];

const RateCards: React.FC<RateCardsProps> = ({
  title = "Explore your investment possibilities",
  cards = defaultCards,
  className = "",
}) => {
  return (
    <section
      className={`relative overflow-hidden bg-[#15181e] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 ${className}`}
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#D91222]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#3B82F6]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl sm:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            <span className="h-px w-7 bg-[#D91222]" />
            AvendCrest
          </span>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
            Discover the tools and opportunities available through
            AvendCrest. Review the details of each offering to find what
            aligns with your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => (
            <article
              key={`${card.intro}-${index}`}
              className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#1c2635] via-[#191f2a] to-[#11151c] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-black/30 sm:p-8"
            >
              {/* Card glow */}
              <div
                className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[80px] ${
                  index === 1 ? "bg-[#3B82F6]/10" : "bg-[#D91222]/10"
                }`}
              />

              <div className="relative flex flex-1 flex-col">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ADAEB0]">
                    {card.intro}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-sm text-white/70 transition group-hover:border-[#D91222]/50 group-hover:text-[#D91222]">
                    0{index + 1}
                  </span>
                </div>

                {card.rate && (
                  <div className="mb-6">
                    {card.currency && (
                      <span className="mr-1 text-lg text-[#ADAEB0]">
                        {card.currency}
                      </span>
                    )}

                    <span className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                      {card.rate}
                    </span>
                  </div>
                )}

                <div className="mb-8 space-y-4">
                  {card.description.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D91222]" />
                      <p className="text-sm leading-6 text-[#ADAEB0]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto border-t border-white/[0.08] pt-6">
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#D91222]"
                  >
                    {card.linkLabel}
                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs leading-6 text-[#777d87]">
          Investment products and services may involve risk. Review the
          relevant product information, fees, and terms before making
          investment decisions.
        </p>
      </div>
    </section>
  );
};

export default RateCards;
