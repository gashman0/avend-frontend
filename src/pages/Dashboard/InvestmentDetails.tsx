
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Coins,
  DollarSign,
  Hourglass,
  RefreshCw,
  TrendingUp,
  Wallet,
  XCircle,
  History,
  CircleAlert,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import {
  useGetUserInvestmentDetails,
  useGetUserInvestmentROIHistory,
} from "../../network/me/queries";

const PRIMARY = "#E1161F";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value || 0);

const formatCrypto = (value: number, asset: string) =>
  `${Number(value || 0).toLocaleString("en-US", {
    maximumFractionDigits: 12,
  })} ${asset}`;

const formatDate = (date: string | null) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Active":
      return "bg-emerald-500/10 text-emerald-400";

    case "Matured":
      return "bg-blue-500/10 text-blue-400";

    case "Cancelled":
      return "bg-red-500/10 text-red-400";

    default:
      return "bg-white/10 text-white/60";
  }
};

const InvestmentDetails = () => {
  const { investmentId } = useParams<{ investmentId: string }>();

  const [historyPage, setHistoryPage] = useState(1);
  const historyLimit = 10;

  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useGetUserInvestmentDetails(investmentId || "");

  const {
    data: historyData,
    isLoading: historyLoading,
    isError: historyError,
    refetch: refetchHistory,
    isFetching: historyFetching,
  } = useGetUserInvestmentROIHistory(
    investmentId || "",
    historyPage,
    historyLimit
  );

  const investment = data?.investment;

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-white/60">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#E1161F]" />
          <p className="text-sm">Loading investment details...</p>
        </div>
      </div>
    );
  }

  if (isError || !investment) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center px-4 text-center text-white">
        <XCircle size={36} className="mb-4 text-red-400" />

        <h3 className="text-lg font-semibold">
          Unable to load investment
        </h3>

        <p className="mt-2 max-w-sm text-sm text-white/45">
          We couldn't retrieve this investment. It may not exist or may
          no longer be accessible.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-lg bg-[#E1161F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c9131b]"
          >
            Try Again
          </button>

          <Link
            to="/dashboard/investments"
            className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-white/75 transition hover:bg-white/5"
          >
            Back to Investments
          </Link>
        </div>
      </div>
    );
  }

  const isActive = investment.rawStatus === "active";
  const isCompleted = investment.rawStatus === "completed";

  const progress = Math.min(
    Math.max(investment.progress || 0, 0),
    100
  );

  return (
    <div className="space-y-8 pb-10 text-white">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/dashboard/investments"
            className="mb-3 inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Investments
          </Link>

          <h2 className="text-2xl font-semibold">
            Investment Details
          </h2>

          <p className="mt-1 text-sm text-white/45">
            Monitor your investment performance and ROI.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            refetch();
            refetchHistory();
          }}
          disabled={isFetching || historyFetching}
          className="flex w-fit items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/5 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={
              isFetching || historyFetching ? "animate-spin" : ""
            }
          />
          Refresh
        </button>
      </div>

      {/* Investment overview */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#242932] to-[#191d24] p-6 sm:p-7">
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#E1161F]/10 blur-3xl" />

        <div className="relative">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold">
                  {investment.plan}
                </h3>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyles(
                    investment.status
                  )}`}
                >
                  {investment.status}
                </span>
              </div>

              <p className="mt-2 text-sm text-white/40">
                Reference: {investment.id}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 sm:min-w-[190px]">
              <p className="text-xs text-white/45">
                Original Investment
              </p>

              <h3 className="mt-2 text-2xl font-semibold">
                {formatCurrency(investment.principal)}
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <OverviewItem
              icon={<Coins size={18} />}
              label="Crypto Invested"
              value={formatCrypto(investment.amount, investment.asset)}
            />

            <OverviewItem
              icon={<DollarSign size={18} />}
              label="Entry Price"
              value={formatCurrency(investment.priceUSD)}
            />

            <OverviewItem
              icon={<TrendingUp size={18} />}
              label="Daily ROI Rate"
              value={`${investment.roiRate}%`}
            />

            <OverviewItem
              icon={<CalendarDays size={18} />}
              label="Investment Duration"
              value={`${investment.duration} days`}
            />
          </div>
        </div>
      </section>

      {/* ROI overview */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-semibold">ROI Overview</h3>
          <p className="mt-1 text-sm text-white/40">
            Track your projected and accumulated returns.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={<TrendingUp size={19} />}
            label="Expected Total ROI"
            value={formatCurrency(investment.expectedROI)}
            description="Projected ROI for the full duration"
          />

          <MetricCard
            icon={<DollarSign size={19} />}
            label="Accumulated ROI"
            value={formatCurrency(investment.roiEarned)}
            description="ROI accrued internally"
            accent="text-emerald-400"
          />

          <MetricCard
            icon={<Hourglass size={19} />}
            label="Remaining ROI"
            value={formatCurrency(investment.remainingROI)}
            description="ROI yet to accrue"
          />

          <MetricCard
            icon={<Wallet size={19} />}
            label="ROI Paid"
            value={formatCurrency(investment.roiPaid)}
            description="ROI credited to your wallet"
            accent="text-emerald-400"
          />
        </div>
      </section>

      {/* Investment progress */}
      <section className="rounded-xl border border-white/10 bg-[#1B1F27] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold">Investment Progress</h3>

            <p className="mt-1 text-sm text-white/40">
              {investment.accruedDays} of {investment.duration} accrual
              days completed
            </p>
          </div>

          <p className="text-xl font-semibold text-[#E1161F]">
            {progress.toFixed(1)}%
          </p>
        </div>

        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              backgroundColor: PRIMARY,
            }}
          />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3">
          <ProgressItem
            label="Completed Periods"
            value={`${investment.accruedDays} days`}
          />

          <ProgressItem
            label="Remaining Periods"
            value={`${investment.remainingDays} days`}
          />

          <ProgressItem
            label="Daily Expected ROI"
            value={formatCurrency(investment.dailyRoi)}
          />
        </div>
      </section>

      {/* Investment timeline */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-semibold">Investment Timeline</h3>
          <p className="mt-1 text-sm text-white/40">
            Important dates throughout your investment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <TimelineItem
            icon={<CalendarDays size={18} />}
            label="Investment Started"
            value={formatDate(investment.startDate)}
          />

          <TimelineItem
            icon={<Clock3 size={18} />}
            label="Maturity Date"
            value={formatDate(investment.maturityDate)}
          />

          <TimelineItem
            icon={<TrendingUp size={18} />}
            label="Last ROI Accrual"
            value={formatDate(investment.lastAccrualDate)}
          />

          <TimelineItem
            icon={<CheckCircle2 size={18} />}
            label="Completed On"
            value={formatDate(investment.completedAt)}
          />
        </div>
      </section>

      {/* Payout information */}
      <section className="rounded-xl border border-white/10 bg-[#1B1F27] p-5 sm:p-6">
        <div className="mb-5">
          <h3 className="text-lg font-semibold">Payout Information</h3>
          <p className="mt-1 text-sm text-white/40">
            Details of your principal and ROI settlement.
          </p>
        </div>

        <div className="space-y-4">
          <PayoutRow
            label="Original Principal"
            value={formatCrypto(investment.amount, investment.asset)}
          />

          <PayoutRow
            label="Principal Returned"
            value={investment.principalReturned ? "Yes" : "Not yet"}
            highlight={investment.principalReturned}
          />

          <PayoutRow
            label="ROI Credited"
            value={formatCurrency(investment.roiPaid)}
            highlight={investment.roiPaid > 0}
          />

          <PayoutRow
            label="ROI Crypto Quantity Paid"
            value={formatCrypto(investment.roiPaidAmount, investment.asset)}
          />

          <PayoutRow
            label="Settlement Price"
            value={
              investment.settlementPriceUSD
                ? formatCurrency(investment.settlementPriceUSD)
                : "Pending settlement"
            }
          />

          <PayoutRow
            label="Investment Status"
            value={investment.status}
          />
        </div>

        {isActive && (
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-blue-400/10 bg-blue-500/[0.07] p-4">
            <Clock3
              size={19}
              className="mt-0.5 shrink-0 text-blue-400"
            />

            <p className="text-sm leading-relaxed text-white/65">
              Your ROI accumulates throughout the investment period.
              Accumulated ROI and your original principal are credited
              separately when the investment matures.
            </p>
          </div>
        )}

        {isCompleted && (
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-emerald-400/10 bg-emerald-500/[0.07] p-4">
            <CheckCircle2
              size={19}
              className="mt-0.5 shrink-0 text-emerald-400"
            />

            <p className="text-sm leading-relaxed text-white/65">
              This investment has matured. Review the payout information
              above for the ROI and principal settlement recorded for
              this investment.
            </p>
          </div>
        )}
      </section>

      {/* ROI accrual history */}
      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#1B1F27]">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <History size={19} className="text-[#E1161F]" />
              <h3 className="text-lg font-semibold">
                ROI Accrual History
              </h3>
            </div>

            <p className="mt-1 text-sm text-white/40">
              A record of ROI accumulated throughout your investment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetchHistory()}
            disabled={historyFetching}
            className="flex w-fit items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/5 disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={historyFetching ? "animate-spin" : ""}
            />
            Refresh History
          </button>
        </div>

        {/* History loading */}
        {historyLoading && (
          <div className="flex min-h-[180px] items-center justify-center text-white/50">
            <div className="text-center">
              <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-[#E1161F]" />
              <p className="text-sm">Loading ROI history...</p>
            </div>
          </div>
        )}

        {/* History error */}
        {!historyLoading && historyError && (
          <div className="flex min-h-[180px] flex-col items-center justify-center px-5 text-center">
            <CircleAlert size={30} className="mb-3 text-red-400" />

            <p className="text-sm text-white/70">
              Unable to retrieve your ROI history.
            </p>

            <button
              type="button"
              onClick={() => refetchHistory()}
              className="mt-3 text-sm font-semibold text-[#E1161F] hover:text-red-400"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty history */}
        {!historyLoading &&
          !historyError &&
          historyData?.history.length === 0 && (
            <div className="flex min-h-[200px] flex-col items-center justify-center px-5 text-center">
              <div className="mb-3 rounded-full bg-white/5 p-4 text-white/35">
                <TrendingUp size={24} />
              </div>

              <p className="font-medium text-white/80">
                No ROI history yet
              </p>

              <p className="mt-1 max-w-sm text-sm text-white/40">
                Your ROI accrual records will appear here once your first
                investment period has been completed.
              </p>
            </div>
          )}

        {/* History table */}
        {!historyLoading &&
            !historyError &&
            historyData &&
            historyData.history.length > 0 && (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/40">
                      <th className="px-5 py-4 font-medium">Period</th>
                      <th className="px-5 py-4 font-medium">Start Date</th>
                      <th className="px-5 py-4 font-medium">End Date</th>
                      <th className="px-5 py-4 text-right font-medium">
                        ROI Accrued
                      </th>
                      <th className="px-5 py-4 text-right font-medium">
                        Total Accumulated
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {historyData.history.map((record) => (
                      <tr
                        key={record._id}
                        className="border-b border-white/5 transition hover:bg-white/[0.02] last:border-0"
                      >
                        <td className="px-5 py-4 text-sm font-medium text-white/80">
                          Day {record.accrualDay}
                        </td>

                        <td className="px-5 py-4 text-sm text-white/50">
                          {formatDate(record.periodStart)}
                        </td>

                        <td className="px-5 py-4 text-sm text-white/50">
                          {formatDate(record.periodEnd)}
                        </td>

                        <td className="px-5 py-4 text-right text-sm font-semibold text-emerald-400">
                          +{formatCurrency(record.amountUSD)}
                        </td>

                        <td className="px-5 py-4 text-right text-sm font-semibold text-white/80">
                          {formatCurrency(record.cumulativeROI)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-xs text-white/40">
                  Page {historyData.pagination.page} of{" "}
                  {Math.max(historyData.pagination.totalPages, 1)}
                  {" · "}
                  {historyData.pagination.total} accrual records
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={
                      !historyData.pagination.hasPreviousPage ||
                      historyFetching
                    }
                    onClick={() =>
                      setHistoryPage((previous) =>
                        Math.max(previous - 1, 1)
                      )
                    }
                    className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/65 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Previous
                  </button>

                  <button
                    type="button"
                    disabled={
                      !historyData.pagination.hasNextPage ||
                      historyFetching
                    }
                    onClick={() =>
                      setHistoryPage((previous) => previous + 1)
                    }
                    className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/65 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
      </section>
    </div>
  );
};

/* Reusable components */

const OverviewItem = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) => (
  <div className="border-t border-white/10 pt-4">
    <div className="flex items-center gap-2 text-white/40">
      {icon}
      <span className="text-xs">{label}</span>
    </div>

    <p className="mt-2 break-words text-sm font-semibold text-white">
      {value}
    </p>
  </div>
);

const MetricCard = ({
  icon,
  label,
  value,
  description,
  accent = "text-white",
}: {
  icon: ReactNode;
  label: string;
  value: string;
  description: string;
  accent?: string;
}) => (
  <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5 transition hover:border-white/15">
    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-[#E1161F]">
      {icon}
    </div>

    <p className="text-sm text-white/45">{label}</p>

    <h3 className={`mt-2 break-words text-xl font-semibold ${accent}`}>
      {value}
    </h3>

    <p className="mt-2 text-xs text-white/35">{description}</p>
  </div>
);

const ProgressItem = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => (
  <div>
    <p className="text-xs text-white/40">{label}</p>
    <p className="mt-1 text-sm font-semibold text-white/80">{value}</p>
  </div>
);

const TimelineItem = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#1B1F27] p-4">
    <div className="rounded-lg bg-white/5 p-2 text-[#E1161F]">
      {icon}
    </div>

    <div className="min-w-0">
      <p className="text-xs text-white/40">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-white/80">
        {value}
      </p>
    </div>
  </div>
);

const PayoutRow = ({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <div className="flex flex-col gap-1 border-b border-white/5 pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
    <p className="text-sm text-white/45">{label}</p>

    <p
      className={`break-words text-sm font-semibold ${
        highlight ? "text-emerald-400" : "text-white/80"
      }`}
    >
      {value}
    </p>
  </div>
);

export default InvestmentDetails;
