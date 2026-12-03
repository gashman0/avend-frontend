
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bitcoin,
  Coins,
  Wallet,
} from "lucide-react";

type CryptoAsset = {
  symbol: string;
  name: string;
  description: string;
  color: string;
  background: string;
};

const cryptoAssets: CryptoAsset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    description: "Deposit Bitcoin into your AvendCrest wallet.",
    color: "text-orange-500",
    background: "bg-orange-500/10",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    description: "Deposit Ethereum into your AvendCrest wallet.",
    color: "text-indigo-400",
    background: "bg-indigo-500/10",
  },
  {
    symbol: "SOL",
    name: "Solana",
    description: "Deposit Solana into your AvendCrest wallet.",
    color: "text-purple-400",
    background: "bg-purple-500/10",
  },
  {
    symbol: "BNB",
    name: "BNB",
    description: "Deposit BNB into your AvendCrest wallet.",
    color: "text-yellow-500",
    background: "bg-yellow-500/10",
  },
  {
    symbol: "USDT",
    name: "Tether",
    description: "Deposit Tether into your AvendCrest wallet.",
    color: "text-emerald-500",
    background: "bg-emerald-500/10",
  },
];

const Deposit = () => {
  const navigate = useNavigate();

  const handleAssetSelect = (symbol: string) => {
    navigate(`/dashboard/wallet/deposit/${symbol.toLowerCase()}`);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Page heading */}
      <div>
        <button
          onClick={() => navigate("/dashboard/wallet")}
          className="mb-5 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Wallet
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1161F]/10 text-[#E1161F]">
            <Wallet size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-white">
              Deposit Funds
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Choose the cryptocurrency you want to deposit.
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
              Make a secure deposit
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-400">
              Select your preferred cryptocurrency to view the available
              deposit network and AvendCrest receiving address.
            </p>
          </div>
        </div>
      </div>

      {/* Crypto options */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">
          Select Cryptocurrency
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cryptoAssets.map((asset) => (
            <button
              key={asset.symbol}
              type="button"
              onClick={() => handleAssetSelect(asset.symbol)}
              className="group flex w-full items-center gap-4 rounded-xl border border-white/10 bg-[#1C2028] p-5 text-left transition duration-200 hover:border-[#E1161F]/60 hover:bg-[#222731]"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${asset.background} ${asset.color}`}
              >
                <span className="text-sm font-bold">
                  {asset.symbol}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-white">
                  {asset.name}
                </h3>
                <p className="mt-1 text-xs leading-5 text-gray-400">
                  {asset.description}
                </p>
              </div>

              <ArrowRight
                size={19}
                className="shrink-0 text-gray-500 transition group-hover:translate-x-1 group-hover:text-[#E1161F]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Security note */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-4">
        <h3 className="text-sm font-medium text-white">
          Important Deposit Notice
        </h3>
        <p className="mt-2 text-sm leading-6 text-gray-400">
          Always verify the cryptocurrency and network before sending funds.
          Deposits sent through an unsupported network may not be recoverable.
        </p>
      </div>
    </div>
  );
};

export default Deposit;
