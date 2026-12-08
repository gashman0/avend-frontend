
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Wallet,
  TrendingUp,
  Clock3,
  CircleAlert,
  CircleCheck,
  ShieldCheck,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import {
  useGetInvestmentPlans,
  useWallet,
} from "../../network/me/queries";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

const InvestmentAmount = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPlanId = location.state?.selectedPlan;

  const [amount, setAmount] = useState("");

  const {
    data: plansData,
    isLoading: plansLoading,
    isError: plansError,
    refetch: refetchPlans,
  } = useGetInvestmentPlans();

  const {
    data: walletData,
    isLoading: walletLoading,
    isError: walletError,
    refetch: refetchWallet,
  } = useWallet();

  const plan = plansData?.plans?.find(
    (item) => item._id === selectedPlanId
  );

  const availableBalance =
    walletData?.wallet?.totalBalanceUSD ?? 0;

  const investmentAmount = Number(amount);

  const isValidNumber =
    amount.trim() !== "" &&
    Number.isFinite(investmentAmount) &&
    investmentAmount > 0 &&
    Math.round(investmentAmount * 100) / 100 === investmentAmount;

  const dailyRoi = useMemo(() => {
    if (!plan || !isValidNumber) return 0;

    return investmentAmount * (plan.dailyRoi / 100);
  }, [plan, investmentAmount, isValidNumber]);

  const totalRoi = useMemo(() => {
    if (!plan) return 0;

    return dailyRoi * plan.durationDays;
  }, [dailyRoi, plan]);

  const totalReturn = investmentAmount + totalRoi;

  const validationMessage = useMemo(() => {
    if (!amount.trim()) return "Enter an amount to continue.";

    if (!isValidNumber) {
      return "Enter a valid amount with no more than two decimal places.";
    }

    if (!plan) return "Investment plan is unavailable.";

    if (investmentAmount < plan.minInvestment) {
      return `Minimum investment for this plan is ${formatCurrency(
        plan.minInvestment
      )}.`;
    }

    if (investmentAmount > plan.maxInvestment) {
      return `Maximum investment for this plan is ${formatCurrency(
        plan.maxInvestment
      )}.`;
    }

    if (investmentAmount > availableBalance) {
      return "Your available wallet balance is insufficient.";
    }

    return "";
  }, [
    amount,
    isValidNumber,
    plan,
    investmentAmount,
    availableBalance,
  ]);

  const canContinue =
    Boolean(plan) &&
    !validationMessage &&
    !walletLoading &&
    !walletError;

  const handleAmountChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    // Allow empty input and valid decimal numbers.
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
    }
  };

  const handleContinue = () => {
    if (!canContinue || !plan) return;

    navigate("/dashboard/investments/review", {
      state: {
        selectedPlan: plan._id,
        amount: investmentAmount,
      },
    });
  };

  if (!selectedPlanId) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#1B1F27] px-5 text-center text-white">
        <CircleAlert size={36} className="mb-4 text-amber-400" />

        <h3 className="text-lg font-semibold">
          No investment plan selected
        </h3>

        <p className="mt-2 max-w-sm text-sm text-white/45">
          Please select an investment plan before entering an amount.
        </p>

        <button
          type="button"
          onClick={() => navigate("/dashboard/plans")}
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#c9131b]"
        >
          Browse Plans
        </button>
      </div>
    );
  }

  if (plansLoading || walletLoading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center text-white">
        <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#E1161F]" />

        <p className="text-sm text-white/50">
          Preparing your investment...
        </p>
      </div>
    );
  }

  if (plansError || walletError) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#1B1F27] px-5 text-center text-white">
        <CircleAlert size={36} className="mb-4 text-red-400" />

        <h3 className="text-lg font-semibold">
          Unable to load investment information
        </h3>

        <p className="mt-2 max-w-sm text-sm text-white/45">
          We couldn't retrieve your plan or wallet information.
          Please try again.
        </p>

        <button
          type="button"
          onClick={() => {
            if (plansError) refetchPlans();
            if (walletError) refetchWallet();
          }}
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#c9131b]"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#1B1F27] px-5 text-center text-white">
        <CircleAlert size={36} className="mb-4 text-amber-400" />

        <h3 className="text-lg font-semibold">
          Investment plan unavailable
        </h3>

        <p className="mt-2 max-w-sm text-sm text-white/45">
          This plan may no longer be available. Please choose another plan.
        </p>

        <button
          type="button"
          onClick={() => navigate("/dashboard/plans")}
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#c9131b]"
        >
          Browse Plans
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-white">

      {/* Header */}
      <div>
        <button
          type="button"
          onClick={() =>
            navigate("/dashboard/investments/details", {
              state: { selectedPlan: plan._id },
            })
          }
          className="mb-5 flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Investment Details
        </button>

        <h2 className="text-2xl font-semibold">
          Enter Investment Amount
        </h2>

        <p className="mt-1 text-sm text-white/45">
          Choose how much you would like to invest in your selected plan.
        </p>
      </div>

      {/* Selected plan and wallet balance */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

        <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5">
          <p className="text-sm text-white/40">
            Selected Investment Plan
          </p>

          <h3 className="mt-3 text-xl font-semibold">
            {plan.name}
          </h3>

          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <span className="text-white/50">
              <span className="font-semibold text-emerald-400">
                {plan.dailyRoi}%
              </span>{" "}
              Daily ROI
            </span>

            <span className="text-white/50">
              <span className="font-semibold text-white">
                {plan.durationDays}
              </span>{" "}
              Days
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/40">
              Available Wallet Balance
            </p>

            <Wallet size={19} className="text-white/40" />
          </div>

          <h3 className="mt-3 text-2xl font-semibold">
            {formatCurrency(availableBalance)}
          </h3>

          <p className="mt-2 text-xs text-white/40">
            Your available balance for investment.
          </p>
        </div>

      </div>

      {/* Amount input */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6 sm:p-8">

        <div>
          <h3 className="text-lg font-semibold">
            How much would you like to invest?
          </h3>

          <p className="mt-1 text-sm text-white/40">
            Enter an amount within the investment limits of this plan.
          </p>
        </div>

        <div className="mt-7">

          <label
            htmlFor="investmentAmount"
            className="mb-3 block text-sm font-medium text-white/65"
          >
            Investment Amount (USD)
          </label>

          <div className="flex items-center rounded-xl border border-white/10 bg-[#15181E] px-4 transition focus-within:border-[#E1161F]">
            <span className="text-lg font-semibold text-white/40">
              $
            </span>

            <input
              id="investmentAmount"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0.00"
              value={amount}
              onChange={handleAmountChange}
              className="w-full bg-transparent px-3 py-4 text-2xl font-semibold text-white outline-none placeholder:text-white/20"
            />

            <span className="text-sm font-medium text-white/35">
              USD
            </span>
          </div>

          <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-white/40">
            <span>
              Minimum: {formatCurrency(plan.minInvestment)}
            </span>

            <span>
              Maximum: {formatCurrency(plan.maxInvestment)}
            </span>
          </div>

          {/* Validation */}
          {amount.trim() !== "" && validationMessage && (
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/15 bg-red-500/5 p-3 text-sm text-red-300">
              <CircleAlert size={17} className="mt-0.5 shrink-0" />
              <p>{validationMessage}</p>
            </div>
          )}

          {canContinue && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/15 bg-emerald-500/5 p-3 text-sm text-emerald-400">
              <CircleCheck size={17} />
              Your investment amount is valid.
            </div>
          )}

        </div>

        {/* Quick amount suggestions */}
        <div className="mt-6">
          <p className="mb-3 text-xs font-medium text-white/40">
            Quick amount
          </p>

          <div className="flex flex-wrap gap-2">
            {[0.25, 0.5, 0.75, 1].map((percentage) => {
              const suggestedAmount = Math.round(
                Math.min(plan.maxInvestment, availableBalance) *
                  percentage *
                  100
              ) / 100;

              return (
                <button
                  key={percentage}
                  type="button"
                  disabled={
                    suggestedAmount < plan.minInvestment ||
                    suggestedAmount <= 0
                  }
                  onClick={() =>
                    setAmount(suggestedAmount.toFixed(2))
                  }
                  className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-white/55 transition hover:border-[#E1161F]/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {Math.round(percentage * 100)}%
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Live ROI calculation */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <TrendingUp size={20} />
          </div>

          <div>
            <h3 className="font-semibold">
              Your Projected Returns
            </h3>

            <p className="text-xs text-white/40">
              Calculated automatically as you enter your amount.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Investment Amount
            </span>

            <span className="font-medium">
              {formatCurrency(isValidNumber ? investmentAmount : 0)}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Expected Daily ROI ({plan.dailyRoi}%)
            </span>

            <span className="font-medium text-emerald-400">
              {formatCurrency(dailyRoi)}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Duration
            </span>

            <span className="font-medium">
              {plan.durationDays} days
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Projected Total ROI
            </span>

            <span className="font-medium text-emerald-400">
              {formatCurrency(totalRoi)}
            </span>
          </div>

          <div className="border-t border-white/10 pt-5">
            <div className="flex justify-between gap-3">
              <div>
                <p className="text-sm text-white/45">
                  Projected Total Return
                </p>

                <p className="mt-1 text-xs text-white/30">
                  Principal + projected ROI
                </p>
              </div>

              <span className="text-xl font-semibold text-emerald-400">
                {formatCurrency(
                  isValidNumber ? totalReturn : 0
                )}
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Investment note */}
      <div className="rounded-xl border border-amber-500/15 bg-amber-500/5 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck
            size={20}
            className="mt-0.5 shrink-0 text-amber-400"
          />

          <div>
            <h4 className="text-sm font-semibold text-amber-300">
              Important Information
            </h4>

            <p className="mt-2 text-sm leading-6 text-white/50">
              The projected ROI is an illustration based on the selected
              plan's daily rate and duration. Actual returns depend on
              the applicable investment terms and are not guaranteed.
              Your principal remains invested according to those terms.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

        <button
          type="button"
          onClick={() =>
            navigate("/dashboard/investments/details", {
              state: { selectedPlan: plan._id },
            })
          }
          className="rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/5 hover:text-white"
        >
          Back
        </button>

        <button
          type="button"
          disabled={!canContinue}
          onClick={handleContinue}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#c9131b] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Review Investment
          <ArrowRight size={17} />
        </button>

      </div>

    </div>
  );
};

export default InvestmentAmount;
