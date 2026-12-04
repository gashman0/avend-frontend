
import { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  FileImage,
  Info,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";

type DepositDetailsState = {
  asset: string;
  assetName: string;
  network: string;
  networkId: string;
  walletAddress: string;
  amount: number;
};

const DepositConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const deposit = location.state as DepositDetailsState | null;

  const [referenceCode, setReferenceCode] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  if (!deposit) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-8 text-center">
        <h2 className="text-lg font-semibold text-white">
          Deposit details not found
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Please start your deposit process again.
        </p>
        <button
          onClick={() => navigate("/dashboard/wallet/deposit")}
          className="mt-5 rounded-lg bg-[#E1161F] px-5 py-3 text-sm font-medium text-white"
        >
          Start Deposit
        </button>
      </div>
    );
  }

  const handleScreenshotChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Screenshot must not exceed 5MB.");
      return;
    }

    setError("");
    setScreenshot(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeScreenshot = () => {
    if (preview) URL.revokeObjectURL(preview);

    setScreenshot(null);
    setPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    if (!referenceCode.trim()) {
      setError("Please enter your transaction reference code.");
      return;
    }

    if (!screenshot) {
      setError("Please upload your transaction screenshot.");
      return;
    }

    setError("");

    // The actual API submission will be connected in the next step.
    // Do not credit the user's wallet from this frontend action.
    alert("Your deposit details are ready for submission. API integration is next.");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-10">
      {/* Heading */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="mb-5 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Deposit Details
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E1161F]/10 text-[#E1161F]">
            <CheckCircle2 size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-white">
              Confirm Your Deposit
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Provide your transaction details to complete your deposit request.
            </p>
          </div>
        </div>
      </div>

      {/* Deposit summary */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-5">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Deposit Summary
        </h2>

        <div className="space-y-4">
          <div className="flex justify-between gap-4">
            <span className="text-sm text-gray-400">Cryptocurrency</span>
            <span className="text-sm font-medium text-white">
              {deposit.assetName} ({deposit.asset})
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-sm text-gray-400">Network</span>
            <span className="text-sm font-medium text-white">
              {deposit.network}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-sm text-gray-400">Amount to Deposit</span>
            <span className="text-sm font-semibold text-white">
              {deposit.amount} {deposit.asset}
            </span>
          </div>

          <div className="border-t border-white/10 pt-4">
            <p className="mb-2 text-xs text-gray-400">
              Receiving Address
            </p>
            <p className="break-all text-xs leading-5 text-white">
              {deposit.walletAddress}
            </p>
          </div>
        </div>
      </div>

      {/* Reference code */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-5">
        <label
          htmlFor="referenceCode"
          className="mb-2 block text-sm font-medium text-white"
        >
          Transaction Reference Code / TXID
        </label>

        <input
          id="referenceCode"
          type="text"
          value={referenceCode}
          onChange={(event) => setReferenceCode(event.target.value)}
          placeholder="Enter your blockchain transaction ID"
          className="w-full rounded-lg border border-white/10 bg-[#15181E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#E1161F]"
        />

        <p className="mt-2 text-xs leading-5 text-gray-500">
          Enter the transaction hash or TXID generated after sending your crypto.
        </p>
      </div>

      {/* Screenshot upload */}
      <div className="rounded-xl border border-white/10 bg-[#1C2028] p-5">
        <h2 className="text-sm font-medium text-white">
          Transaction Screenshot
        </h2>

        <p className="mt-1 text-xs text-gray-400">
          Upload a screenshot showing your completed transaction. Maximum size: 5MB.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleScreenshotChange}
          className="hidden"
        />

        {preview ? (
          <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10">
            <img
              src={preview}
              alt="Deposit transaction screenshot"
              className="max-h-72 w-full object-contain bg-[#15181E]"
            />

            <button
              type="button"
              onClick={removeScreenshot}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white hover:bg-red-600"
            >
              <X size={17} />
            </button>

            <div className="flex items-center gap-2 border-t border-white/10 p-3">
              <FileImage size={16} className="text-green-500" />
              <span className="truncate text-xs text-gray-300">
                {screenshot?.name}
              </span>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-[#15181E] px-4 py-10 transition hover:border-[#E1161F]"
          >
            <Upload size={28} className="text-[#E1161F]" />
            <span className="mt-3 text-sm font-medium text-white">
              Click to upload screenshot
            </span>
            <span className="mt-1 text-xs text-gray-500">
              PNG, JPG or JPEG
            </span>
          </button>
        )}
      </div>

      {/* Review notice */}
      <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
        <div className="flex items-start gap-3">
          <Info size={19} className="mt-0.5 shrink-0 text-yellow-500" />
          <div>
            <h3 className="text-sm font-medium text-white">
              Deposit Verification
            </h3>
            <p className="mt-1 text-xs leading-5 text-gray-400">
              Your deposit will remain pending until our team verifies the
              transaction on the blockchain. Your wallet will only be credited
              after successful verification.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-400">
          {error}
        </p>
      )}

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
          onClick={handleSubmit}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#E1161F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          <ShieldCheck size={17} />
          Submit Deposit
        </button>
      </div>
    </div>
  );
};

export default DepositConfirmation;
