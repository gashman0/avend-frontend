
import React from "react";

export interface Disclosure {
  title: string;
  content: string;
}

export interface DisclosuresProps {
  title?: string;
  description?: string;
  disclosures?: Disclosure[];
  className?: string;
}

const defaultDisclosures: Disclosure[] = [
  {
    title: "Investment Risk",
    content:
      "All investments involve risk, including the possible loss of some or all of the capital invested. The value of investments can rise or fall, and past performance is not a reliable indicator of future results.",
  },
  {
    title: "No Guaranteed Returns",
    content:
      "No investment return is guaranteed unless explicitly stated in applicable, verified product documentation. Be cautious of claims suggesting that an investment is risk-free or that profits are certain.",
  },
  {
    title: "Independent Decisions",
    content:
      "Information provided through the platform should not be treated as a substitute for independent research or professional financial advice. Consider your financial circumstances, objectives, and risk tolerance before making an investment decision.",
  },
  {
    title: "Product Terms and Fees",
    content:
      "Investment options may have different eligibility requirements, fees, holding periods, withdrawal conditions, and other terms. Review the relevant product documentation carefully before participating.",
  },
  {
    title: "Digital Asset Risk",
    content:
      "Digital assets can be highly volatile and may involve additional risks, including liquidity, technology, custody, and regulatory risks. Only consider exposure after understanding the risks involved.",
  },
];

const Disclosures: React.FC<DisclosuresProps> = ({
  title = "Important Information & Disclosures",
  description = "Please take time to review the following information before using AvendCrest or making an investment decision.",
  disclosures = defaultDisclosures,
  className = "",
}) => {
  return (
    <section
      className={`relative overflow-hidden bg-[#0f1115] px-5 py-16 sm:px-8 lg:px-12 lg:py-20 ${className}`}
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#3B82F6]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            <span className="h-px w-7 bg-[#D91222]" />
            Important Information
          </span>

          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#ADAEB0] sm:text-base">
            {description}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {disclosures.map((disclosure, index) => (
            <article
              key={`${disclosure.title}-${index}`}
              className="rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#191f2a] to-[#11151c] p-5 sm:p-6"
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D91222]/30 bg-[#D91222]/10 text-xs font-semibold text-[#D91222]">
                  {index + 1}
                </span>

                <h3 className="text-base font-semibold text-white">
                  {disclosure.title}
                </h3>
              </div>

              <p className="pl-10 text-sm leading-7 text-[#ADAEB0]">
                {disclosure.content}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 border-t border-white/[0.08] pt-6">
          <p className="text-xs leading-6 text-[#777d87]">
            This information is general in nature and does not describe
            every risk or condition that may apply to a particular
            investment. Always consult the applicable product terms and
            documentation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Disclosures;
