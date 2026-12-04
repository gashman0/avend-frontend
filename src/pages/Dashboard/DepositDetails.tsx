
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  Check,
  Copy,
  Info,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { depositWallets } from "../../components/config/deposit-wallets";

const assetNames: Record<string, string> = {
  btc: "Bitcoin",
  eth: "Ethereum",
  sol: "Solana",
  bnb: "BNB",
  usdt: "Tether",
};

const DepositDetails = () => {
  const navigate = useNavigate();
  const { asset } = useParams<{ asset: string }>();

  const selectedAsset = asset?.toLowerCase() || "";
  const assetName = assetNames[selectedAsset];
  const networks = depositWallets[selectedAsset] || [];

  const [selectedNetworkId, setSelectedNetworkId] = useState(
    networks[0]?.id || ""
  );
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedNetwork = networks.find(
    (network) => network.id === selectedNetworkId
  );

  const walletAddress = selectedNetwork?.walletAddress || "";
  const isAddressConfigured = walletAddress.trim().length > 0;
  const numericAmount = Number(amount);

  if (!assetName || networks.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-8 text-center">
        <h2 className="text-lg font-semibold text-white">
          Unsupported cryptocurrency
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Please select a supported cryptocurrency.
        </p>
        <button
          onClick={() => navigate("/dashboard/wallet/deposit")}
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-3 text-sm font-medium text-white"
        >
          Back to Deposit
        </button>
      </div>
    );
  }

  const handleCopyAddress = async () => {
    if (!walletAddress) return;

    try {
      await navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleContinue = () => {
    if (!isAddressConfigured || !numericAmount || numericAmount <= 0) {
      return;
    }

    navigate("/dashboard/wallet/deposit/confirmation", {
      state: {
        asset: selectedAsset.toUpperCase(),
        assetName,
        network: selectedNetwork?.name,
        networkId: selectedNetwork?.id,
        walletAddress,
        amount: numericAmount,
      },
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      {/* Heading */}
      <div>
        <button
          onClick={() => navigate("/dashboard/wallet/deposit")}
          className="mb-5 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Cryptocurrency Selection
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1161F]/10 text-[#E1161F]">
            <Wallet size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-white">
              Deposit {assetName}
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Follow the instructions below to make your deposit.
            </p>
          </div>
        </div>
      </div>

      {/* Network selection */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-5">
        <label className="mb-3 block text-sm font-medium text-white">
          Select Deposit Network
        </label>

        <div className="space-y-3">
          {networks.map((network) => (
            <button
              key={network.id}
              type="button"
              onClick={() => {
                setSelectedNetworkId(network.id);
                setCopied(false);
              }}
              className={`flex w-full items-center justify-between rounded-lg border p-4 text-left transition ${
                selectedNetworkId === network.id
                  ? "border-[#E1161F] bg-[#E1161F]/5"
                  : "border-white/10 bg-[#15181E] hover:border-white/30"
              }`}
            >
              <div>
                <p className="text-sm font-medium text-white">
                  {network.name}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {network.id.toUpperCase()}
                </p>
              </div>

              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                  selectedNetworkId === network.id
                    ? "border-[#E1161F] bg-[#E1161F] text-white"
                    : "border-gray-500"
                }`}
              >
                {selectedNetworkId === network.id && <Check size={13} />}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Receiving address */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-5">
        <h2 className="text-lg font-semibold text-white">
          Deposit Address
        </h2>

        <p className="mt-1 text-sm text-gray-400">
          Send only {assetName} using the selected network.
        </p>

        {isAddressConfigured ? (
          <div className="mt-5 flex flex-col items-center">
            <div className="rounded-xl bg-white p-4">
              <QRCodeSVG
                value={walletAddress}
                size={190}
                level="H"
                includeMargin
              />
            </div>

            <p className="mt-5 text-xs text-gray-400">
              Your {selectedNetwork?.name} receiving address
            </p>

            <div className="mt-2 flex w-full items-center gap-2 rounded-lg border border-white/10 bg-[#15181E] p-3">
              <p className="min-w-0 flex-1 break-all text-sm text-white">
                {walletAddress}
              </p>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="flex shrink-0 items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs text-white hover:bg-white/20"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4">
            <p className="text-sm font-medium text-yellow-400">
              Receiving address not configured
            </p>
            <p className="mt-1 text-xs leading-5 text-gray-400">
              The receiving wallet for this network has not been configured
              yet. Deposits cannot proceed until a valid address is provided.
            </p>
          </div>
        )}
      </div>

      {/* Amount */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-5">
        <label className="mb-2 block text-sm font-medium text-white">
          Amount to Deposit ({selectedAsset.toUpperCase()})
        </label>

        <input
          type="number"
          min="0"
          step="any"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder={`Enter amount in ${selectedAsset.toUpperCase()}`}
          className="w-full rounded-lg border border-white/10 bg-[#15181E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#E1161F]"
        />

        <p className="mt-2 text-xs text-gray-500">
          Enter the amount you intend to send.
        </p>
      </div>

      {/* Warning */}
      <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 shrink-0 text-yellow-500" size={19} />
          <div>
            <h3 className="text-sm font-medium text-white">
              Important
            </h3>
            <p className="mt-1 text-xs leading-5 text-gray-400">
              Always verify the receiving address and network before sending.
              Transfers made to an incorrect address or unsupported network
              may be irreversible.
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={() => navigate("/dashboard/wallet")}
          className="rounded-lg border border-white/10 px-6 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={handleContinue}
          disabled={
            !isAddressConfigured ||
            !amount ||
            !Number.isFinite(numericAmount) ||
            numericAmount <= 0
          }
          className="rounded-lg bg-[#E1161F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          I've Made the Deposit
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={15} />
        Your deposit will be reviewed before your wallet is credited.
      </div>
    </div>
  );
};

export default DepositDetails;
