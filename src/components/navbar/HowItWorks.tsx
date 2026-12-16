
import React from "react";
import { Link } from "react-router-dom";
import {
  UserPlus,
  Wallet,
  ClipboardList,
  Activity,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Bitcoin,
  CircleDollarSign,
  Coins,
  RefreshCw,
  Clock3,
  AlertTriangle,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Register for an AvendCrest account and complete the required account setup. Your account gives you access to the platform dashboard and available features.",
  },
  {
    number: "02",
    icon: Wallet,
    title: "Fund Your Wallet",
    description:
      "Choose from the supported digital assets and follow the platform's deposit instructions. Your deposit will be reflected in your account after the required confirmation and processing.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Choose an Investment Plan",
    description:
      "Review the available plans, including their investment amounts, stated daily ROI, and duration. Select a plan that you understand and are comfortable with.",
  },
  {
    number: "04",
    icon: Activity,
    title: "Monitor Your Investment",
    description:
      "Use your dashboard to follow your investment status and account activity during the investment period.",
  },
  {
    number: "05",
    icon: CheckCircle2,
    title: "Receive Your Maturity Funds",
    description:
      "When the investment reaches its maturity date, the principal and earned ROI are credited to your platform wallet according to the applicable plan terms.",
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Manage Your Wallet",
    description:
      "After funds are available in your wallet, you can review your balance and submit a withdrawal request through the supported withdrawal process.",
  },
];

const assets = [
  { symbol: "BTC", name: "Bitcoin", icon: Bitcoin },
  { symbol: "ETH", name: "Ethereum", icon: Coins },
  { symbol: "SOL", name: "Solana", icon: Activity },
  { symbol: "BNB", name: "BNB", icon: CircleDollarSign },
  { symbol: "USDT", name: "Tether", icon: Wallet },
];

const HowItWorks = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#D91222]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D91222]/30 bg-[#D91222]/10 px-4 py-2 text-sm text-red-300">
              <Activity size={17} />
              Getting Started with AvendCrest
            </div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Your journey,{" "}
              <span className="text-[#D91222]">step by step.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              From setting up your account to managing your digital asset
              investments, here's an overview of how the AvendCrest platform
              works.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Create an Account
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/#investment-plans"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#D91222] hover:text-[#D91222]"
              >
                View Investment Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process steps */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            The Process
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Six steps to get started.
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            Here's how users move through the main features of the AvendCrest
            platform.
          </p>
        </div>

        <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#1c2635] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D91222]/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                    <Icon size={23} />
                  </div>

                  <span className="text-3xl font-bold text-white/10">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-semibold">{step.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Supported assets */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Supported Digital Assets
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Choose from supported assets.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              AvendCrest currently supports the following digital assets for
              relevant wallet and platform activities.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {assets.map((asset) => {
              const Icon = asset.icon;

              return (
                <div
                  key={asset.symbol}
                  className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-[#D91222]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-4 font-bold">{asset.symbol}</h3>
                  <p className="mt-1 text-sm text-[#ADAEB0]">{asset.name}</p>
                </div>
              );
            })}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-[#ADAEB0]">
            Supported assets and networks may change. Always verify the
            selected asset and deposit network before sending funds.
          </p>
        </div>
      </section>

      {/* Investment lifecycle */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Understanding Your Investment
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Know what happens during your investment period.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Every investment plan has its own terms. Before committing funds,
              review the amount required, stated daily ROI, investment
              duration, and applicable conditions.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              At maturity, the principal and earned ROI are credited to your
              platform wallet in accordance with the selected plan's terms.
              You can then review your available balance and use the supported
              withdrawal process.
            </p>

            <Link
              to="/#investment-plans"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D91222] transition hover:text-red-400"
            >
              Explore available plans
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#10141c] p-6 sm:p-8">
            <h3 className="text-lg font-semibold">Investment lifecycle</h3>
            <p className="mt-2 text-sm text-[#ADAEB0]">
              An illustrative overview
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Investment created",
                  description: "You select and confirm an available plan.",
                  icon: ClipboardList,
                },
                {
                  title: "Investment period",
                  description: "Your investment runs for the plan's stated duration.",
                  icon: Clock3,
                },
                {
                  title: "Maturity reached",
                  description: "The investment reaches its scheduled end date.",
                  icon: CheckCircle2,
                },
                {
                  title: "Wallet credited",
                  description: "Principal and earned ROI are credited according to the plan terms.",
                  icon: Wallet,
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                        <Icon size={20} />
                      </div>

                      {index !== 3 && (
                        <div className="my-2 h-8 w-px bg-white/10" />
                      )}
                    </div>

                    <div className="pb-3">
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-[#ADAEB0]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Important information */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6 sm:flex-row sm:items-start sm:p-8">
            <AlertTriangle
              size={25}
              className="shrink-0 text-amber-400"
            />

            <div>
              <h3 className="font-semibold text-white">
                Important investment information
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                Digital asset investments involve risk, including market
                volatility and the possible loss of capital. Stated ROI figures
                and projected outcomes are subject to the applicable plan
                terms and should not be interpreted as a guarantee of future
                results. Review all available information before investing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D91222]/10 text-[#D91222]">
            <ShieldCheck size={27} />
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            Ready to explore AvendCrest?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#ADAEB0] sm:text-base">
            Learn about the available plans, understand their terms, and
            explore the platform before making a decision.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold transition hover:bg-red-700"
            >
              Create an Account
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:border-[#D91222] hover:text-[#D91222]"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default HowItWorks;
