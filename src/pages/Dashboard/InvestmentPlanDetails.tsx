
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  TrendingUp,
  ShieldCheck,
  Wallet,
  CircleAlert,
} from "lucide-react";

import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useGetInvestmentPlans } from "../../network/me/queries";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

const InvestmentPlanDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedPlanId = searchParams.get("plan");

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetInvestmentPlans();

  const plan = data?.plans?.find(
    (item) => item._id === selectedPlanId
  );

  const handleContinue = () => {
    if (!plan) return;

    navigate(
      `/dashboard/investments/amount?plan=${encodeURIComponent(plan._id)}`
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center text-white">
        <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#E1161F]" />
        <p className="text-sm text-white/50">
          Loading investment details...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#1B1F27] px-5 text-center text-white">
        <CircleAlert size={36} className="mb-4 text-red-400" />

        <h3 className="text-lg font-semibold">
          Unable to load investment plan
        </h3>

        <p className="mt-2 text-sm text-white/45">
          We couldn't retrieve the selected investment plan.
          Please try again.
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#c9131b]"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!selectedPlanId || !plan) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#1B1F27] px-5 text-center text-white">
        <CircleAlert size={36} className="mb-4 text-amber-400" />

        <h3 className="text-lg font-semibold">
          Investment plan not found
        </h3>

        <p className="mt-2 max-w-sm text-sm text-white/45">
          Please select an available investment plan before continuing.
        </p>

        <button
          type="button"
          onClick={() => navigate("/dashboard/plans")}
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#c9131b]"
        >
          Browse Investment Plans
        </button>
      </div>
    );
  }

  const projectedRoi = plan.dailyRoi * plan.durationDays;

  const exampleAmount = plan.minInvestment;
  const exampleDailyRoi =
    exampleAmount * (plan.dailyRoi / 100);

  const exampleTotalRoi =
    exampleDailyRoi * plan.durationDays;

  const exampleTotalReturn =
    exampleAmount + exampleTotalRoi;

  return (
    <div className="space-y-8 text-white">

      {/* Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/dashboard/plans")}
          className="mb-5 flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Investment Plans
        </button>

        <h2 className="text-2xl font-semibold">
          Investment Details
        </h2>

        <p className="mt-1 text-sm text-white/45">
          Review your selected investment plan before proceeding.
        </p>
      </div>

      {/* Plan overview */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6 sm:p-8">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">

          <div>
            <span className="inline-flex rounded-full bg-[#E1161F]/10 px-3 py-1 text-xs font-medium text-[#ff6b70]">
              Selected Investment Plan
            </span>

            <h3 className="mt-4 text-2xl font-semibold">
              {plan.name}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/45">
              {plan.description}
            </p>
          </div>

          {plan.featured && (
            <span className="w-fit rounded-full border border-[#E1161F]/30 bg-[#E1161F]/10 px-4 py-2 text-xs font-semibold text-[#ff6b70]">
              Featured Plan
            </span>
          )}
        </div>

        <div className="my-7 border-t border-white/10" />

        {/* Plan metrics */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <div className="flex items-center gap-2 text-white/40">
              <TrendingUp size={17} />
              <p className="text-sm">Daily ROI</p>
            </div>

            <h4 className="mt-3 text-2xl font-semibold text-emerald-400">
              {plan.dailyRoi}%
            </h4>
          </div>

          <div>
            <div className="flex items-center gap-2 text-white/40">
              <Clock3 size={17} />
              <p className="text-sm">Duration</p>
            </div>

            <h4 className="mt-3 text-2xl font-semibold">
              {plan.durationDays} Days
            </h4>
          </div>

          <div>
            <div className="flex items-center gap-2 text-white/40">
              <Wallet size={17} />
              <p className="text-sm">Minimum Investment</p>
            </div>

            <h4 className="mt-3 text-2xl font-semibold">
              {formatCurrency(plan.minInvestment)}
            </h4>
          </div>

          <div>
            <div className="flex items-center gap-2 text-white/40">
              <Wallet size={17} />
              <p className="text-sm">Maximum Investment</p>
            </div>

            <h4 className="mt-3 text-2xl font-semibold">
              {formatCurrency(plan.maxInvestment)}
            </h4>
          </div>

        </div>

        <div className="mt-7 rounded-lg border border-emerald-500/15 bg-emerald-500/5 p-4">

          <p className="text-sm text-white/50">
            Projected ROI over the full duration
          </p>

          <h4 className="mt-2 text-2xl font-semibold text-emerald-400">
            {projectedRoi}%
          </h4>

          <p className="mt-1 text-xs text-white/40">
            Based on the plan's daily ROI multiplied by its duration.
          </p>

        </div>
      </div>

      {/* Plan features */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6">

        <h3 className="text-lg font-semibold">
          Plan Features
        </h3>

        <p className="mt-1 text-sm text-white/40">
          Benefits and conditions associated with this plan.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {plan.features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-3"
            >
              <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                <Check size={13} />
              </div>

              <p className="text-sm text-white/65">
                {feature}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* Example calculation */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <TrendingUp size={20} />
          </div>

          <div>
            <h3 className="font-semibold">
              Example ROI Calculation
            </h3>

            <p className="text-xs text-white/40">
              Based on the minimum investment amount.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white/45">
              Investment Amount
            </span>

            <span className="font-medium">
              {formatCurrency(exampleAmount)}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white/45">
              Daily ROI
            </span>

            <span className="font-medium text-emerald-400">
              {formatCurrency(exampleDailyRoi)}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white/45">
              Total Projected ROI
            </span>

            <span className="font-medium text-emerald-400">
              {formatCurrency(exampleTotalRoi)}
            </span>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex justify-between gap-3">
              <span className="text-sm text-white/45">
                Projected Total Return
              </span>

              <span className="text-lg font-semibold text-emerald-400">
                {formatCurrency(exampleTotalReturn)}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Important information */}
      <div className="rounded-xl border border-amber-500/15 bg-amber-500/5 p-5">

        <div className="flex items-start gap-3">
          <ShieldCheck
            size={20}
            className="mt-0.5 shrink-0 text-amber-400"
          />

          <div>
            <h4 className="text-sm font-semibold text-amber-300">
              Before You Continue
            </h4>

            <p className="mt-2 text-sm leading-6 text-white/50">
              Review the investment amount limits, ROI calculation,
              duration, and applicable investment conditions carefully.
              Projected returns are illustrative and are not guaranteed.
              Your principal will remain invested according to the
              selected plan's terms.
            </p>
          </div>
        </div>

      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

        <button
          type="button"
          onClick={() => navigate("/dashboard/plans")}
          className="rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/5 hover:text-white"
        >
          Choose Another Plan
        </button>

        <button
          type="button"
          onClick={handleContinue}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#c9131b]"
        >
          Continue
          <ArrowRight size={17} />
        </button>

      </div>

    </div>
  );
};

export default InvestmentPlanDetails;
