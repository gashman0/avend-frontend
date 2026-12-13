
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coins,
  Loader2,
  ShieldAlert,
  Wallet,
} from "lucide-react";

import { useWallet, useSubmitWithdrawal } from "../../network/me/queries";

import type { CryptoAsset, WithdrawalNetwork } from "../../network/me/types";

const WITHDRAWAL_FEE_RATE = 0.005;

type AssetOption = {
  symbol: CryptoAsset;
  name: string;
  color: string;
  background: string;
  networks: {
    value: WithdrawalNetwork;
    label: string;
  }[];
};

const cryptoAssets: AssetOption[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    color: "text-orange-500",
    background: "bg-orange-500/10",
    networks: [{ value: "bitcoin", label: "Bitcoin Network" }],
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    color: "text-indigo-400",
    background: "bg-indigo-500/10",
    networks: [{ value: "ethereum", label: "Ethereum (ERC20)" }],
  },
  {
    symbol: "SOL",
    name: "Solana",
    color: "text-purple-400",
    background: "bg-purple-500/10",
    networks: [{ value: "solana", label: "Solana Network" }],
  },
  {
    symbol: "BNB",
    name: "BNB",
    color: "text-yellow-500",
    background: "bg-yellow-500/10",
    networks: [{ value: "bep20", label: "BNB Smart Chain (BEP20)" }],
  },
  {
    symbol: "USDT",
    name: "Tether",
    color: "text-emerald-500",
    background: "bg-emerald-500/10",
    networks: [
      { value: "trc20", label: "TRON (TRC20)" },
      { value: "erc20", label: "Ethereum (ERC20)" },
      { value: "bep20", label: "BNB Smart Chain (BEP20)" },
    ],
  },
];

const formatCrypto = (value: number) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 8,
  });

const formatUSD = (value: number) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const Withdrawal = () => {
  const navigate = useNavigate();

  const walletQuery = useWallet();
  const withdrawalMutation = useSubmitWithdrawal();

  const [asset, setAsset] = useState<CryptoAsset | "">("");
  const [network, setNetwork] = useState<WithdrawalNetwork | "">("");
  const [destinationAddress, setDestinationAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<"form" | "review">("form");

  const wallet = walletQuery.data?.wallet;

  const selectedAsset = cryptoAssets.find(
    (item) => item.symbol === asset
  );

  const availableBalance = asset
    ? wallet?.assets?.[asset]?.balance ?? 0
    : 0;

  const amountValue = Number(amount) || 0;
  const feeAmount = amountValue * WITHDRAWAL_FEE_RATE;
  const netAmount = amountValue - feeAmount;

  const currentPrice = asset
    ? wallet?.assets?.[asset]?.priceUSD ?? 0
    : 0;

  const isValidAmount =
    Number.isFinite(amountValue) &&
    amountValue > 0 &&
    amountValue <= availableBalance &&
    netAmount > 0 &&
    Number(amountValue.toFixed(8)) === amountValue;

  const canContinue =
    Boolean(asset) &&
    Boolean(network) &&
    destinationAddress.trim().length >= 10 &&
    destinationAddress.trim().length <= 200 &&
    isValidAmount;

  const handleAssetChange = (value: CryptoAsset) => {
    setAsset(value);
    setNetwork("");
    setAmount("");
  };

  const handleSubmit = () => {
    if (!asset || !network || !canContinue) return;

    withdrawalMutation.mutate({
      asset,
      network,
      amount: amountValue,
      destinationAddress: destinationAddress.trim(),
    });
  };

  const handleBack = () => {
    if (step === "review") {
      setStep("form");
      return;
    }

    navigate("/dashboard/wallet");
  };

  if (walletQuery.isLoading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <Loader2 className="animate-spin text-[#E1161F]" size={30} />
      </div>
    );
  }

  if (walletQuery.isError || !wallet) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-6">
        <p className="text-sm text-red-400">
          Unable to load your wallet balance. Please try again.
        </p>
        <button
          onClick={() => walletQuery.refetch()}
          className="mt-4 rounded-lg bg-[#E1161F] px-4 py-2 text-sm font-medium text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Successful withdrawal request
  if (withdrawalMutation.isSuccess) {
    const withdrawal = withdrawalMutation.data?.withdrawal;

    return (
      <div className="mx-auto max-w-2xl space-y-6 pb-10">
        <div className="rounded-2xl border border-emerald-500/20 bg-[#1C2028] p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-semibold text-white">
            Withdrawal Request Submitted
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-400">
            Your withdrawal request has been submitted successfully.
            It is now awaiting review and processing.
          </p>

          <div className="mt-7 space-y-4 rounded-xl border border-white/10 bg-[#151922] p-5 text-left">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-gray-400">
                Reference
              </span>
              <span className="break-all text-right text-sm font-medium text-white">
                {withdrawal?.withdrawalId ?? "Submitted"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Amount
              </span>
              <span className="text-sm font-medium text-white">
                {formatCrypto(withdrawal?.amount ?? amountValue)}{" "}
                {withdrawal?.asset ?? asset}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Network
              </span>
              <span className="text-sm text-white">
                {selectedAsset?.networks.find(
                  (item) => item.value === network
                )?.label ?? network}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">
                Status
              </span>
              <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-medium capitalize text-yellow-500">
                {withdrawal?.status ?? "Pending"}
              </span>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-xs text-gray-500">
                Destination address
              </p>
              <p className="mt-2 break-all text-sm text-white">
                {withdrawal?.destinationAddress ?? destinationAddress}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/dashboard/wallet")}
            className="mt-7 w-full rounded-lg bg-[#E1161F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Return to Wallet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Page heading */}
      <div>
        <button
          onClick={handleBack}
          className="mb-5 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          {step === "review" ? "Back to Details" : "Back to Wallet"}
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1161F]/10 text-[#E1161F]">
            <Wallet size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-white">
              Withdraw Funds
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              {step === "review"
                ? "Review your withdrawal details before submitting."
                : "Withdraw cryptocurrency from your AvendCrest wallet."}
            </p>
          </div>
        </div>
      </div>

      {/* Information */}
      <div className="rounded-xl border border-[#E1161F]/20 bg-[#E1161F]/5 p-4">
        <div className="flex items-start gap-3">
          <Coins className="mt-0.5 shrink-0 text-[#E1161F]" size={20} />
          <div>
            <h3 className="text-sm font-medium text-white">
              Secure withdrawal
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-400">
              Withdrawal requests are reviewed before funds are sent.
              A 0.5% processing fee is deducted from your requested amount.
            </p>
          </div>
        </div>
      </div>

      {step === "form" ? (
        <>
          {/* Asset selection */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-white">
              Select Cryptocurrency
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {cryptoAssets.map((item) => {
                const balance =
                  wallet.assets[item.symbol]?.balance ?? 0;

                const isSelected = asset === item.symbol;

                return (
                  <button
                    key={item.symbol}
                    type="button"
                    onClick={() => handleAssetChange(item.symbol)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-[#E1161F] bg-[#E1161F]/5"
                        : "border-white/10 bg-[#1C2028] hover:border-[#E1161F]/50"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${item.background} ${item.color}`}
                    >
                      <span className="text-xs font-bold">
                        {item.symbol}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-white">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-gray-400">
                        Balance: {formatCrypto(balance)} {item.symbol}
                      </p>
                    </div>

                    {isSelected && (
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-[#E1161F]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Withdrawal form */}
          {selectedAsset && (
            <div className="space-y-5 rounded-xl border border-white/10 bg-[#1C2028] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white">
                Withdrawal Details
              </h2>

              {/* Available balance */}
              <div className="rounded-lg border border-white/10 bg-[#151922] p-4">
                <p className="text-xs text-gray-400">
                  Available {asset} Balance
                </p>
                <p className="mt-1 text-xl font-semibold text-white">
                  {formatCrypto(availableBalance)} {asset}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {formatUSD(availableBalance * currentPrice)}
                </p>
              </div>

              {/* Network */}
              <div>
                <label
                  htmlFor="withdrawal-network"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Select Network
                </label>

                <select
                  id="withdrawal-network"
                  value={network}
                  onChange={(event) =>
                    setNetwork(event.target.value as WithdrawalNetwork)
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#151922] px-4 py-3 text-sm text-white outline-none transition focus:border-[#E1161F]"
                >
                  <option value="">Choose a network</option>
                  {selectedAsset.networks.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination address */}
              <div>
                <label
                  htmlFor="destination-address"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Destination Wallet Address
                </label>

                <textarea
                  id="destination-address"
                  rows={3}
                  value={destinationAddress}
                  onChange={(event) =>
                    setDestinationAddress(event.target.value)
                  }
                  placeholder="Enter the recipient's wallet address"
                  maxLength={200}
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#151922] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#E1161F]"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Double-check that this address supports the selected network.
                </p>
              </div>

              {/* Amount */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="withdrawal-amount"
                    className="text-sm font-medium text-white"
                  >
                    Withdrawal Amount ({asset})
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setAmount(formatCrypto(availableBalance))
                    }
                    className="text-xs font-medium text-[#E1161F] hover:text-red-400"
                  >
                    Max
                  </button>
                </div>

                <input
                  id="withdrawal-amount"
                  type="number"
                  min="0"
                  step="any"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="0.00"
                  className="w-full rounded-lg border border-white/10 bg-[#151922] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#E1161F]"
                />

                {amount !== "" && amountValue > availableBalance && (
                  <p className="mt-2 text-xs text-red-400">
                    Amount exceeds your available balance.
                  </p>
                )}

                {amount !== "" &&
                  amountValue > 0 &&
                  !isValidAmount &&
                  amountValue <= availableBalance && (
                    <p className="mt-2 text-xs text-red-400">
                      Enter a valid amount with no more than 8 decimal places.
                    </p>
                  )}
              </div>

              {/* Fee summary */}
              <div className="space-y-3 rounded-lg border border-white/10 bg-[#151922] p-4">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-400">
                    Withdrawal Amount
                  </span>
                  <span className="text-white">
                    {formatCrypto(amountValue)} {asset}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-gray-400">
                    Processing Fee (0.5%)
                  </span>
                  <span className="text-white">
                    {formatCrypto(feeAmount)} {asset}
                  </span>
                </div>

                <div className="flex justify-between gap-4 border-t border-white/10 pt-3">
                  <span className="text-sm font-medium text-white">
                    You Will Receive
                  </span>
                  <span className="text-sm font-semibold text-emerald-400">
                    {formatCrypto(Math.max(netAmount, 0))} {asset}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={!canContinue}
                onClick={() => setStep("review")}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Review Withdrawal
                <ArrowRight size={17} />
              </button>
            </div>
          )}
        </>
      ) : (
        /* Review step */
        <div className="space-y-5 rounded-xl border border-white/10 bg-[#1C2028] p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-white">
            Confirm Withdrawal
          </h2>

          <div className="space-y-4 rounded-lg border border-white/10 bg-[#151922] p-4">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-400">Asset</span>
              <span className="font-medium text-white">{asset}</span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="text-gray-400">Network</span>
              <span className="text-right text-white">
                {selectedAsset?.networks.find(
                  (item) => item.value === network
                )?.label}
              </span>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-xs text-gray-400">
                Destination Address
              </p>
              <p className="mt-2 break-all text-sm leading-6 text-white">
                {destinationAddress}
              </p>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-gray-400">Withdrawal Amount</span>
                <span className="text-white">
                  {formatCrypto(amountValue)} {asset}
                </span>
              </div>

              <div className="mt-3 flex justify-between gap-4 text-sm">
                <span className="text-gray-400">Processing Fee</span>
                <span className="text-white">
                  {formatCrypto(feeAmount)} {asset}
                </span>
              </div>

              <div className="mt-3 flex justify-between gap-4 border-t border-white/10 pt-3">
                <span className="font-medium text-white">
                  Recipient Receives
                </span>
                <span className="font-semibold text-emerald-400">
                  {formatCrypto(netAmount)} {asset}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4">
            <div className="flex items-start gap-3">
              <ShieldAlert
                size={20}
                className="mt-0.5 shrink-0 text-yellow-500"
              />
              <div>
                <h3 className="text-sm font-medium text-white">
                  Please verify before submitting
                </h3>
                <p className="mt-1 text-xs leading-5 text-gray-400">
                  Cryptocurrency transfers cannot generally be reversed.
                  Make sure the destination address and network are correct.
                  Your withdrawal amount will be deducted from your wallet
                  when the request is submitted.
                </p>
              </div>
            </div>
          </div>

          {withdrawalMutation.isError && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
              <p className="text-sm text-red-400">
                {withdrawalMutation.error instanceof Error
                  ? withdrawalMutation.error.message
                  : "Unable to submit your withdrawal. Please try again."}
              </p>
            </div>
          )}

          <button
            type="button"
            disabled={withdrawalMutation.isPending}
            onClick={handleSubmit}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {withdrawalMutation.isPending ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                Confirm Withdrawal
                <ArrowRight size={17} />
              </>
            )}
          </button>

          <button
            type="button"
            disabled={withdrawalMutation.isPending}
            onClick={() => setStep("form")}
            className="w-full rounded-lg border border-white/10 px-5 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 disabled:opacity-50"
          >
            Edit Details
          </button>
        </div>
      )}

      {/* Security notice */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-4">
        <h3 className="text-sm font-medium text-white">
          Important Withdrawal Notice
        </h3>
        <p className="mt-2 text-sm leading-6 text-gray-400">
          Only withdraw to a wallet that supports the selected cryptocurrency
          and network. Incorrect addresses or network selections may result
          in permanent loss of funds.
        </p>
      </div>
    </div>
  );
};

export default Withdrawal;
