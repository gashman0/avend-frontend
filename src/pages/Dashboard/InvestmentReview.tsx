
import { useMemo, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Loader2,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

import {useSearchParams, useNavigate } from "react-router-dom";

import {
  useGetInvestmentPlans,
  useWallet,
  useCreateInvestment,
} from "../../network/me/queries";

const SUPPORTED_ASSETS = ["BTC", "ETH", "USDT", "BNB", "SOL"] as const;

type Asset = (typeof SUPPORTED_ASSETS)[number];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

const formatCrypto = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 12,
  }).format(amount);

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });

const InvestmentReview = () => {
const navigate = useNavigate();
const [searchParams] = useSearchParams();

const selectedPlanId = searchParams.get("plan");

const [draft] = useState(() => {
  if (!selectedPlanId) return null;

  try {
    const savedDraft = sessionStorage.getItem("investmentDraft");

    if (!savedDraft) return null;

    const parsedDraft = JSON.parse(savedDraft);

    const isSupportedAsset = SUPPORTED_ASSETS.includes(
      parsedDraft.asset
    );

    if (
      parsedDraft.planId !== selectedPlanId ||
      !isSupportedAsset
    ) {
      return null;
    }

    return parsedDraft;
  } catch {
    return null;
  }
});

const amount = Number(draft?.amount);

const selectedAsset = draft?.asset as Asset | undefined;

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

  const {
    mutate: createInvestment,
    isPending,
    isSuccess,
    isError: investmentError,
    error: mutationError,
    data: investmentResponse,
  } = useCreateInvestment();

  useEffect(() => {
    if (isSuccess && investmentResponse?.investment) {
      sessionStorage.removeItem("investmentDraft");
    }
  }, [isSuccess, investmentResponse]);

  const plan = plansData?.plans?.find(
    (item) => item._id === selectedPlanId
  );

  // Selected asset information
  const walletAssets = walletData?.wallet?.assets;

  const selectedAssetData = selectedAsset
    ? walletAssets?.[selectedAsset]
    : undefined;

  const availableBalance = Number(
    selectedAssetData?.valueUSD ?? 0
  );

  const cryptoBalance = Number(
    selectedAssetData?.balance ?? 0
  );

  const assetPrice = Number(
    selectedAssetData?.priceUSD ?? 0
  );

  // Estimated cryptocurrency quantity
  const estimatedCryptoAmount =
    assetPrice > 0 && Number.isFinite(amount) && amount > 0
      ? amount / assetPrice
      : 0;

  // ROI calculations
  const dailyRoi = useMemo(() => {
    if (!plan || !Number.isFinite(amount)) return 0;

    return amount * (plan.dailyRoi / 100);
  }, [amount, plan]);

  const totalRoi = useMemo(() => {
    if (!plan) return 0;

    return dailyRoi * plan.durationDays;
  }, [dailyRoi, plan]);

  const totalReturn = amount + totalRoi;

  // Remaining selected asset value after investment
  const remainingBalance = Math.max(
    0,
    availableBalance - amount
  );

  // Estimated maturity date
  const estimatedMaturityDate = useMemo(() => {
    if (!plan) return new Date();

    const date = new Date();

    date.setUTCDate(
      date.getUTCDate() + plan.durationDays
    );

    return date;
  }, [plan]);

  // Validate investment amount
  const validAmount =
    Number.isFinite(amount) &&
    amount > 0 &&
    Math.round(amount * 100) / 100 === amount;

  const isValidInvestment =
    Boolean(plan) &&
    Boolean(selectedAsset) &&
    validAmount &&
    amount >= (plan?.minInvestment ?? Infinity) &&
    amount <= (plan?.maxInvestment ?? 0) &&
    assetPrice > 0 &&
    Number.isFinite(assetPrice) &&
    cryptoBalance > 0 &&
    availableBalance > 0 &&
    amount <= availableBalance &&
    estimatedCryptoAmount <= cryptoBalance;

  // Confirm investment
  const handleConfirm = () => {
    if (!plan || !selectedAsset || !isValidInvestment || isPending) {
      return;
    }

    createInvestment({
      planId: plan._id,
      amount,
      asset: selectedAsset,
    });
  };

  // Return to amount page while preserving selections
  const handleBack = () => {
    navigate(
      `/dashboard/investments/amount?plan=${encodeURIComponent(selectedPlanId!)}`
    );
  };

  // Missing investment information
  if (!selectedPlanId || !validAmount || !selectedAsset) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#1B1F27] px-5 text-center text-white">
        <CircleAlert size={36} className="mb-4 text-amber-400" />

        <h3 className="text-lg font-semibold">
          Investment information missing
        </h3>

        <p className="mt-2 max-w-sm text-sm text-white/45">
          Please select an investment plan, choose a cryptocurrency
          and enter a valid amount before proceeding.
        </p>

        <button
          type="button"
          onClick={() =>
            navigate("/dashboard/plans")
          }
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#c9131b]"
        >
          Browse Investment Plans
        </button>
      </div>
    );
  }

  if (plansLoading || walletLoading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center text-white">
        <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#E1161F]" />

        <p className="text-sm text-white/50">
          Preparing your investment review...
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
          We couldn't retrieve your investment plan or wallet information.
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
          This plan is no longer available. Please select another plan.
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

  // Successful investment confirmation
  if (isSuccess && investmentResponse?.investment) {
    const investment = investmentResponse.investment;

    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="w-full max-w-xl rounded-xl border border-white/10 bg-[#1B1F27] p-6 text-center sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
            <CheckCircle2 size={36} />
          </div>

          <h2 className="mt-5 text-2xl font-semibold text-white">
            Investment Successful!
          </h2>

          <p className="mt-2 text-sm leading-6 text-white/45">
            Your investment has been created successfully. You can now
            monitor its progress from your investment portfolio.
          </p>

          <div className="mt-7 rounded-xl border border-white/10 bg-[#15181E] p-5 text-left">
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Investment Reference
              </span>

              <span className="text-right font-medium text-white">
                {investment.investmentId}
              </span>
            </div>

            <div className="my-4 border-t border-white/10" />

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Investment Plan
              </span>

              <span className="font-medium text-white">
                {investment.plan}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Cryptocurrency Used
              </span>

              <span className="font-medium text-white">
                {investment.asset}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Amount Invested
              </span>

              <span className="font-semibold text-white">
                {formatCurrency(investment.amountUSD)}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Crypto Quantity Invested
              </span>

              <span className="font-medium text-white">
                {formatCrypto(investment.amount)} {investment.asset}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Price at Investment
              </span>

              <span className="font-medium text-white">
                {formatCurrency(investment.priceUSD)}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Daily ROI
              </span>

              <span className="font-medium text-emerald-400">
                {formatCurrency(investment.dailyRoi)}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Maturity Date
              </span>

              <span className="font-medium text-white">
                {formatDate(new Date(investment.maturityDate))}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-white/40">
                Remaining Total Wallet Balance
              </span>

              <span className="font-medium text-white">
                {formatCurrency(investmentResponse.availableBalance)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard/investments")}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c9131b]"
          >
            View My Investments
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-white">
      {/* Header */}
      <div>
        <button
          type="button"
          onClick={handleBack}
          className="mb-5 flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Investment Amount
        </button>

        <h2 className="text-2xl font-semibold">
          Review Your Investment
        </h2>

        <p className="mt-1 text-sm text-white/45">
          Carefully review your investment details before confirming.
        </p>
      </div>

      {/* Plan information */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-white/40">
              Selected Investment Plan
            </p>

            <h3 className="mt-2 text-xl font-semibold">
              {plan.name}
            </h3>
          </div>

          <div className="rounded-lg bg-[#E1161F]/10 p-3 text-[#ff6b70]">
            <TrendingUp size={22} />
          </div>
        </div>

        <p className="mt-3 text-sm leading-6 text-white/45">
          {plan.description}
        </p>
      </div>

      {/* Investment summary */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6">
        <h3 className="text-lg font-semibold">
          Investment Summary
        </h3>

        <div className="mt-6 space-y-5">
          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Investment Amount
            </span>

            <span className="font-semibold">
              {formatCurrency(amount)}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Selected Cryptocurrency
            </span>

            <span className="font-semibold">
              {selectedAsset}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Current Asset Price
            </span>

            <span className="font-medium">
              {formatCurrency(assetPrice)}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Available {selectedAsset} Quantity
            </span>

            <span className="font-medium">
              {formatCrypto(cryptoBalance)} {selectedAsset}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Estimated Crypto Deduction
            </span>

            <span className="font-semibold text-red-400">
              {formatCrypto(estimatedCryptoAmount)} {selectedAsset}
            </span>
          </div>

          <div className="border-t border-white/10 pt-5" />

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Daily ROI Rate
            </span>

            <span className="font-medium text-emerald-400">
              {plan.dailyRoi}%
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Expected Daily ROI
            </span>

            <span className="font-medium text-emerald-400">
              {formatCurrency(dailyRoi)}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-sm text-white/45">
              Investment Duration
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
                {formatCurrency(totalReturn)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected asset wallet summary */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-6">
        <div className="flex items-center gap-3">
          <Wallet size={20} className="text-white/45" />

          <h3 className="font-semibold">
            {selectedAsset} Wallet Balance Summary
          </h3>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white/45">
              Current Available {selectedAsset} Value
            </span>

            <span className="font-medium">
              {formatCurrency(availableBalance)}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white/45">
              Investment Deduction
            </span>

            <span className="font-medium text-red-400">
              -{formatCurrency(amount)}
            </span>
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex justify-between gap-3">
              <span className="text-sm text-white/45">
                Remaining {selectedAsset} Value
              </span>

              <span className="text-lg font-semibold">
                {formatCurrency(remainingBalance)}
              </span>
            </div>

            <p className="mt-2 text-xs text-white/35">
              Estimated remaining quantity:{" "}
              {formatCrypto(
                Math.max(0, cryptoBalance - estimatedCryptoAmount)
              )}{" "}
              {selectedAsset}
            </p>
          </div>
        </div>
      </div>

      {/* Investment dates */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5">
          <div className="flex items-center gap-3 text-white/40">
            <CalendarDays size={19} />

            <p className="text-sm">
              Estimated Start Date
            </p>
          </div>

          <p className="mt-3 font-semibold">
            {formatDate(new Date())}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5">
          <div className="flex items-center gap-3 text-white/40">
            <Clock3 size={19} />

            <p className="text-sm">
              Estimated Maturity Date
            </p>
          </div>

          <p className="mt-3 font-semibold">
            {formatDate(estimatedMaturityDate)}
          </p>
        </div>
      </div>

      {/* Validation warning */}
      {!isValidInvestment && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/15 bg-red-500/5 p-5 text-red-300">
          <CircleAlert size={20} className="mt-0.5 shrink-0" />

          <div>
            <h4 className="text-sm font-semibold">
              Investment cannot proceed
            </h4>

            <p className="mt-1 text-sm text-red-300/70">
              Your investment amount is outside the plan limits,
              your selected cryptocurrency balance is insufficient,
              or the asset price is unavailable. Please go back and
              review your investment.
            </p>
          </div>
        </div>
      )}

      {/* Mutation error */}
      {investmentError && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/15 bg-red-500/5 p-5 text-red-300">
          <CircleAlert size={20} className="mt-0.5 shrink-0" />

          <div>
            <h4 className="text-sm font-semibold">
              Investment failed
            </h4>

            <p className="mt-1 text-sm text-red-300/70">
              {mutationError?.message ||
                "We couldn't process your investment. Please try again."}
            </p>
          </div>
        </div>
      )}

      {/* Important note */}
      <div className="rounded-xl border border-amber-500/15 bg-amber-500/5 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck
            size={20}
            className="mt-0.5 shrink-0 text-amber-400"
          />

          <div>
            <h4 className="text-sm font-semibold text-amber-300">
              Confirmation Notice
            </h4>

            <p className="mt-2 text-sm leading-6 text-white/50">
              By confirming, you authorize the deduction of approximately{" "}
              {formatCrypto(estimatedCryptoAmount)} {selectedAsset} (
              {formatCurrency(amount)}) from your selected cryptocurrency
              wallet. The final quantity will be calculated using the
              market price retrieved by our server when your investment
              is processed. Your principal will remain invested according
              to the selected plan's terms. Projected returns are
              illustrative and are not guaranteed.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          disabled={isPending}
          onClick={handleBack}
          className="rounded-lg border border-white/10 px-6 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/5 hover:text-white disabled:opacity-40"
        >
          Edit Investment
        </button>

        <button
          type="button"
          disabled={!isValidInvestment || isPending}
          onClick={handleConfirm}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#c9131b] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              Processing Investment...
            </>
          ) : (
            <>
              Confirm Investment
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InvestmentReview;
