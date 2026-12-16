import { useGetInvestmentPlans } from "../../network/me/queries";

export interface InvestmentPlan {
  _id: string;
  name: string;
  description: string;
  dailyRoi: number;
  projectedRoi: number;
  durationDays: number;
  featured: boolean;
  features: string[];
  minInvestment: number;
  maxInvestment: number;
  status: string;
}

export interface PricingPlansProps {
  title?: string;
  plans?: InvestmentPlan[];
  detailsHref?: string;
  className?: string;
}

interface InvestmentPlansResponse {
  success: boolean;
  count: number;
  plans: InvestmentPlan[];
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);

const formatPercentage = (value: number) => `${value}%`;

function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="mt-1 h-4 w-4 shrink-0 text-[#D91222]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 8.5 3.2 3.2L13 4.8" />
    </svg>
  );
}

export default function PricingPlans({
  title = "Investment Plans",
  plans: suppliedPlans,
  detailsHref,
  className = "",
}: PricingPlansProps) {
  const { data, isLoading, isError, refetch } = useGetInvestmentPlans();

  // Supports the response shape returned by the endpoint.
  const response = data as InvestmentPlansResponse | undefined;

  const plans = (suppliedPlans ?? response?.plans ?? []).filter(
    (plan) => plan.status === "active",
  );

  return (
    <section
      id="investment-plans"
      aria-labelledby="pricing-heading"
      className={`w-full bg-[#15181e] font-sans text-white antialiased ${className}`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            Find your plan
          </p>

          <h2
            id="pricing-heading"
            className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl"
          >
            {title}
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#ADAEB0] sm:text-base">
            Explore our available investment plans and choose the option that
            aligns with your investment goals.
          </p>
        </div>

        {isLoading ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-xl border border-white/10 bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-7"
              >
                <div className="h-5 w-1/2 rounded bg-white/10" />
                <div className="mt-5 h-4 w-full rounded bg-white/10" />
                <div className="mt-3 h-4 w-3/4 rounded bg-white/10" />
                <div className="mt-8 h-10 w-full rounded bg-white/10" />
                <div className="mt-8 h-4 w-2/3 rounded bg-white/10" />
                <div className="mt-4 h-4 w-full rounded bg-white/10" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="mt-12 rounded-xl border border-red-500/20 bg-[#191f2a] px-6 py-12 text-center">
            <p className="text-base font-medium text-white">
              Unable to load investment plans
            </p>

            <p className="mt-2 text-sm text-[#ADAEB0]">
              Something went wrong while retrieving the available plans. Please
              try again.
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-6 rounded-md bg-[#D91222] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
            >
              Try Again
            </button>
          </div>
        ) : plans.length === 0 ? (
          <div className="mt-12 rounded-xl border border-white/10 bg-[#191f2a] px-6 py-12 text-center">
            <p className="text-base font-medium text-white">
              No investment plans available
            </p>

            <p className="mt-2 text-sm text-[#ADAEB0]">
              There are currently no active investment plans. Please check back
              later.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            {plans.map((plan) => (
              <article
                key={plan._id}
                className={`relative flex flex-col rounded-xl border bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-7 ${
                  plan.featured
                    ? "border-[#D91222]/70 shadow-[0_0_30px_rgba(217,18,34,0.10)]"
                    : "border-white/10"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[#D91222] px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Featured
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    {plan.name}
                  </h3>

                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#ADAEB0]">
                    {plan.description}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#0f1115]/60 p-4">
                    <p className="text-xs text-[#ADAEB0]">Daily ROI</p>
                    <p className="mt-2 text-xl font-bold text-white">
                      {formatPercentage(plan.dailyRoi)}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#0f1115]/60 p-4">
                    <p className="text-xs text-[#ADAEB0]">Projected ROI</p>
                    <p className="mt-2 text-xl font-bold text-[#D91222]">
                      {formatPercentage(plan.projectedRoi)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-b border-white/10 pb-6">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-[#ADAEB0]">Duration</span>
                    <span className="font-medium text-white">
                      {plan.durationDays}{" "}
                      {plan.durationDays === 1 ? "day" : "days"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-[#ADAEB0]">Minimum</span>
                    <span className="font-medium text-white">
                      {formatCurrency(plan.minInvestment)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-[#ADAEB0]">Maximum</span>
                    <span className="font-medium text-white">
                      {formatCurrency(plan.maxInvestment)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex-1">
                  <h4 className="text-sm font-semibold text-white">
                    Plan features
                  </h4>

                  <ul className="mt-4 space-y-3">
                    {plan.features.map((feature, index) => (
                      <li
                        key={`${plan._id}-${index}`}
                        className="flex items-start gap-3 text-sm leading-6 text-[#ADAEB0]"
                      >
                        <Check />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`/register?plan=${encodeURIComponent(plan._id)}`}
                  className={`mt-8 flex w-full items-center justify-center rounded-md px-5 py-3.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    plan.featured
                      ? "bg-[#D91222] text-white hover:bg-[#b90f1d]"
                      : "border border-white/20 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  Continue
                </a>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-[#ADAEB0]">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-semibold text-white underline underline-offset-4 transition-colors hover:text-[#D91222]"
            >
              Log in
            </a>
          </p>

          {detailsHref && (
            <a
              href={detailsHref}
              className="text-sm font-medium text-[#ADAEB0] transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              See more details
            </a>
          )}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-[#777b83]">
          Projected returns are estimates and are not guaranteed. Investment
          involves risk, and actual results may differ from projections. Review
          the applicable plan terms and risk disclosures before investing.
        </p>
      </div>
    </section>
  );
}
