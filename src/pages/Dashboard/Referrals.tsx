
import { useState } from "react";
import {
  Users,
  UserCheck,
  Gift,
  Wallet,
  Copy,
  Check,
  Share2,
  Clock3,
  CircleCheck,
  CircleAlert,
} from "lucide-react";

import { useReferralDashboard } from "../../network/me/queries";

const formatDate = (date: string) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const formatAmount = (amount: number | null | undefined) => {
  return Number(amount || 0).toFixed(2);
};

const Referrals = () => {
  const [copied, setCopied] = useState(false);
  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useReferralDashboard(page, 10);

  const referralLink = data?.referral?.link || "";
  const referralCode = data?.referral?.code || "";

  const statistics = data?.statistics;

  const referrals = data?.history || [];

  // Only rewarded referrals appear in reward history.
  const rewardHistory = referrals.filter(
    (referral) => referral.status === "rewarded"
  );

  const stats = [
    {
      label: "Total Referrals",
      value: statistics?.totalReferrals ?? 0,
      description: "People invited",
      icon: Users,
      color: "text-blue-400",
    },
    {
      label: "Successful Referrals",
      value: statistics?.successfulReferrals ?? 0,
      description: "First deposits approved",
      icon: UserCheck,
      color: "text-emerald-400",
    },
    {
      label: "Total Rewards",
      value: `${formatAmount(statistics?.totalRewardsUSDT)} USDT`,
      description: "Rewards credited",
      icon: Gift,
      color: "text-purple-400",
    },
    {
      label: "Pending Referrals",
      value: statistics?.pendingReferrals ?? 0,
      description: "Awaiting first approved deposit",
      icon: Wallet,
      color: "text-yellow-400",
    },
  ];

  const handleCopy = async (value: string) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy referral link:", error);
      setCopied(false);
    }
  };

  const handleShare = async () => {
    if (!referralLink) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join AvendCrest",
          text: "Join me on AvendCrest using my referral link.",
          url: referralLink,
        });
      } catch (error) {
        // Sharing may be cancelled by the user.
        if ((error as Error).name !== "AbortError") {
          console.error("Unable to share referral link:", error);
        }
      }
    } else {
      await handleCopy(referralLink);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8 text-white">
        <div>
          <h2 className="text-2xl font-semibold">Referrals</h2>
          <p className="mt-1 text-sm text-white/45">
            Loading your referral dashboard...
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-xl border border-white/10 bg-[#1B1F27]"
            />
          ))}
        </div>

        <div className="h-48 animate-pulse rounded-xl border border-white/10 bg-[#1B1F27]" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-500/20 bg-[#1B1F27] p-8 text-white">
        <div className="flex items-center gap-3">
          <CircleAlert className="text-red-400" size={22} />

          <div>
            <h3 className="font-semibold">
              Unable to load referrals
            </h3>

            <p className="mt-1 text-sm text-white/45">
              {error instanceof Error
                ? error.message
                : "Something went wrong while retrieving your referral information."}
            </p>
          </div>
        </div>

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

  return (
    <div className="space-y-8 text-white">
      {/* Heading */}
      <div>
        <h2 className="text-2xl font-semibold">Referrals</h2>

        <p className="mt-1 text-sm text-white/45">
          Invite people to AvendCrest and earn fixed referral rewards.
        </p>
      </div>

      {/* Referral reward banner */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#242932] to-[#191d24] p-7 sm:p-8">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#E1161F]/10 blur-3xl" />

        <div className="relative max-w-2xl">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1161F]/15 text-[#E1161F]">
            <Gift size={25} />
          </div>

          <p className="mt-5 text-sm text-white/50">
            Fixed reward per successful referral
          </p>

          <h3 className="mt-2 text-4xl font-bold">
            80.00 USDT
          </h3>

          <p className="mt-3 max-w-lg text-sm leading-6 text-white/50">
            Share your unique referral link or code. Earn 80 USDT
            whenever someone registers through your referral and
            completes their first approved deposit.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-semibold">
            Referral Overview
          </h3>

          <p className="mt-1 text-sm text-white/40">
            Track your invitations and referral rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-[#1B1F27] p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-white/45">
                    {stat.label}
                  </p>

                  <Icon size={20} className={stat.color} />
                </div>

                <h3 className="mt-4 text-2xl font-semibold">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-white/35">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Referral link */}
      <section className="rounded-xl border border-white/10 bg-[#1B1F27] p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E1161F]/10 text-[#E1161F]">
            <Share2 size={20} />
          </div>

          <div>
            <h3 className="font-semibold">Your Referral Link</h3>

            <p className="mt-1 text-xs text-white/40">
              Share this link with people you want to invite.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="flex min-w-0 flex-1 items-center rounded-lg border border-white/10 bg-[#15181E] px-4 py-3">
            <span className="truncate text-sm text-white/65">
              {referralLink || "Referral link unavailable"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(referralLink)}
            disabled={!referralLink}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-5 py-3 text-sm font-semibold transition hover:bg-[#c9131b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Copied!" : "Copy Link"}
          </button>

          <button
            type="button"
            onClick={handleShare}
            disabled={!referralLink}
            className="flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white/75 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Share2 size={17} />
            Share
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-white/35">
            Your referral code:{" "}
            <span className="font-semibold text-white/75">
              {referralCode || "Unavailable"}
            </span>
          </p>

          <button
            type="button"
            onClick={() => handleCopy(referralCode)}
            disabled={!referralCode}
            className="flex items-center gap-2 text-xs font-medium text-white/55 transition hover:text-white disabled:opacity-40"
          >
            <Copy size={13} />
            Copy Code
          </button>
        </div>
      </section>

      {/* Referral history */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-semibold">
            Referral History
          </h3>

          <p className="mt-1 text-sm text-white/40">
            See the people who joined through your referral link or code.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#1B1F27]">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/40">
                <th className="px-5 py-4 font-medium">Referral</th>
                <th className="px-5 py-4 font-medium">Reference</th>
                <th className="px-5 py-4 font-medium">Join Date</th>
                <th className="px-5 py-4 font-medium">Reward</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {referrals.length > 0 ? (
                referrals.map((referral) => (
                  <tr
                    key={referral.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-5 py-4 text-sm font-medium">
                      {referral.referredUser?.name || "User unavailable"}
                    </td>

                    <td className="px-5 py-4 text-sm text-white/50">
                      {referral.id.slice(-8).toUpperCase()}
                    </td>

                    <td className="px-5 py-4 text-sm text-white/50">
                      {formatDate(referral.joinedAt)}
                    </td>

                    <td className="px-5 py-4 text-sm font-medium">
                      {referral.status === "rewarded"
                        ? `${formatAmount(referral.reward.amount)} ${referral.reward.asset}`
                        : "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                          referral.status === "rewarded"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }`}
                      >
                        {referral.status === "rewarded" ? (
                          <CircleCheck size={13} />
                        ) : (
                          <Clock3 size={13} />
                        )}

                        {referral.status === "rewarded"
                          ? "Rewarded"
                          : "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center"
                  >
                    <Users
                      size={30}
                      className="mx-auto text-white/20"
                    />

                    <p className="mt-3 text-sm font-medium text-white/65">
                      No referrals yet
                    </p>

                    <p className="mt-1 text-xs text-white/35">
                      Share your referral link to start inviting people.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data?.pagination && data.pagination.totalPages > 1 && (
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              Page {data.pagination.page} of{" "}
              {data.pagination.totalPages}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={!data.pagination.hasPreviousPage}
                onClick={() => setPage((current) => Math.max(current - 1, 1))}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Previous
              </button>

              <button
                type="button"
                disabled={!data.pagination.hasNextPage}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Reward history */}
      <section>
        <div className="mb-5">
          <h3 className="text-lg font-semibold">Reward History</h3>

          <p className="mt-1 text-sm text-white/40">
            Track referral rewards that have been credited to your wallet.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#1B1F27]">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/40">
                <th className="px-5 py-4 font-medium">Referral</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Amount</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {rewardHistory.length > 0 ? (
                rewardHistory.map((reward) => (
                  <tr
                    key={reward.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-5 py-4 text-sm font-medium">
                      {reward.referredUser?.name || "User unavailable"}
                    </td>

                    <td className="px-5 py-4 text-sm text-white/50">
                      {formatDate(reward.rewardedAt || reward.joinedAt)}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold">
                      {formatAmount(reward.reward.amount)}{" "}
                      {reward.reward.asset}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                        <CircleCheck size={13} />
                        Credited
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-12 text-center"
                  >
                    <Wallet
                      size={30}
                      className="mx-auto text-white/20"
                    />

                    <p className="mt-3 text-sm font-medium text-white/65">
                      No rewards yet
                    </p>

                    <p className="mt-1 text-xs text-white/35">
                      Your referral rewards will appear here after successful referrals.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Referral information */}
      <div className="rounded-xl border border-white/10 bg-[#1B1F27] p-5">
        <div className="flex items-start gap-3">
          <CircleAlert
            size={20}
            className="mt-0.5 shrink-0 text-white/45"
          />

          <div>
            <h4 className="text-sm font-semibold">
              About referral rewards
            </h4>

            <p className="mt-1 text-sm leading-6 text-white/45">
              AvendCrest offers a fixed 80 USDT reward for each
              successful referral. A referral becomes successful
              when the referred user completes their first approved
              deposit. Each referred account can generate only one
              referral reward.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Referrals;
