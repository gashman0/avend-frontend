
import React from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  PieChart,
  TrendingUp,
  Activity,
  Bitcoin,
  Coins,
  CircleDollarSign,
  Layers3,
  ArrowRight,
  Eye,
  RefreshCw,
  ShieldCheck,
  BarChart3,
  ClipboardList,
  AlertTriangle,
} from "lucide-react";

const portfolioFeatures = [
  {
    icon: Wallet,
    title: "Wallet Overview",
    description:
      "View your supported digital asset balances and their corresponding estimated market values from your account dashboard.",
  },
  {
    icon: PieChart,
    title: "Asset Visibility",
    description:
      "Keep track of the different supported cryptocurrencies held in your platform wallet.",
  },
  {
    icon: TrendingUp,
    title: "Investment Tracking",
    description:
      "Review your active investments, selected plans, investment terms, and maturity information.",
  },
  {
    icon: Activity,
    title: "Account Activity",
    description:
      "Follow relevant deposit, withdrawal, and investment activity through your platform records.",
  },
];

const assets = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    description: "Monitor your Bitcoin wallet balance and estimated value.",
    icon: Bitcoin,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    description: "View your Ethereum holdings and corresponding valuation.",
    icon: Coins,
  },
  {
    symbol: "SOL",
    name: "Solana",
    description: "Keep track of your Solana wallet balance.",
    icon: Activity,
  },
  {
    symbol: "BNB",
    name: "BNB",
    description: "Review your BNB holdings and wallet activity.",
    icon: CircleDollarSign,
  },
  {
    symbol: "USDT",
    name: "Tether",
    description: "Monitor your USDT balance and available funds.",
    icon: Wallet,
  },
];

const managementSteps = [
  {
    number: "01",
    title: "Review Your Wallet",
    description:
      "Start with your account dashboard to see your supported asset balances and estimated values.",
  },
  {
    number: "02",
    title: "Monitor Investments",
    description:
      "Review your active investment plans, amounts, durations, and maturity information.",
  },
  {
    number: "03",
    title: "Track Transactions",
    description:
      "Check your account activity to understand deposits, withdrawals, and investment-related records.",
  },
  {
    number: "04",
    title: "Manage Available Funds",
    description:
      "Review eligible wallet funds and submit withdrawal requests through the available platform process.",
  },
];

const PortfolioManagement = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#D91222]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D91222]/30 bg-[#D91222]/10 px-4 py-2 text-sm text-red-300">
              <PieChart size={17} />
              Portfolio Management
            </div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              A clearer view of your{" "}
              <span className="text-[#D91222]">digital assets.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              Keep track of your supported cryptocurrencies, monitor
              investment activity, and understand the value of your digital
              asset holdings through the AvendCrest platform.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold transition hover:bg-red-700"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:border-[#D91222] hover:text-[#D91222]"
              >
                How It Works
              </Link>
            </div>
          </div>

          {/* Illustrative portfolio preview */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-[#D91222]/10 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#10141c] p-6 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-[#ADAEB0]">
                    AvendCrest Dashboard
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    Portfolio Overview
                  </h2>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                  <PieChart size={23} />
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#0f1115]/80 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#ADAEB0]">
                    Total portfolio value
                  </p>
                  <Eye size={18} className="text-[#ADAEB0]" />
                </div>

                <p className="mt-4 text-3xl font-bold">USD —</p>

                <p className="mt-2 text-xs text-[#ADAEB0]">
                  Illustrative dashboard preview — no live account data.
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {assets.slice(0, 4).map((asset) => {
                  const Icon = asset.icon;

                  return (
                    <div
                      key={asset.symbol}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D91222]/10 text-[#D91222]">
                          <Icon size={19} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold">
                            {asset.name}
                          </p>
                          <p className="text-xs text-[#ADAEB0]">
                            {asset.symbol}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm font-semibold text-[#ADAEB0]">
                        — {asset.symbol}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio features */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            Portfolio Visibility
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Understand what's happening in your account.
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            AvendCrest brings together useful account tools to help users
            review their digital asset holdings and investment activity.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#1c2635] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D91222]/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                  <Icon size={23} />
                </div>

                <h3 className="mt-6 font-semibold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Supported assets */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Supported Digital Assets
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Manage your supported assets in one place.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Your portfolio experience includes the digital assets currently
              supported by the AvendCrest platform.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {assets.map((asset) => {
              const Icon = asset.icon;

              return (
                <div
                  key={asset.symbol}
                  className="rounded-2xl border border-white/10 bg-[#191f2a]/70 p-5 transition hover:border-[#D91222]/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 font-bold">{asset.symbol}</h3>
                  <p className="mt-1 text-sm text-white">{asset.name}</p>

                  <p className="mt-3 text-xs leading-6 text-[#ADAEB0]">
                    {asset.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Management process */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Managing Your Portfolio
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Stay informed about your account activity.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Managing a digital asset portfolio involves more than checking
              a balance. Understanding your holdings, active investments, and
              transaction history helps you keep track of your account.
            </p>

            <Link
              to="/how-it-works"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D91222] transition hover:text-red-400"
            >
              Learn how the platform works
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="space-y-4">
            {managementSteps.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6"
              >
                <span className="text-2xl font-bold text-[#D91222]">
                  {step.number}
                </span>

                <div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wallet valuation explanation */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#10141c] p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#ADAEB0]">
                  Example portfolio information
                </p>
                <h3 className="mt-1 text-xl font-bold">
                  Asset vs. market value
                </h3>
              </div>

              <BarChart3 size={25} className="text-[#D91222]" />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-[#0f1115]/80 p-5">
                <p className="text-xs text-[#ADAEB0]">Asset quantity</p>
                <p className="mt-3 text-xl font-bold">0.50 BTC</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0f1115]/80 p-5">
                <p className="text-xs text-[#ADAEB0]">USD valuation</p>
                <p className="mt-3 text-xl font-bold text-[#D91222]">
                  Variable
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <RefreshCw size={20} className="text-[#D91222]" />
              <p className="text-xs leading-6 text-[#ADAEB0]">
                Market prices change, so the estimated USD value of an asset
                may change even when the asset quantity stays the same.
              </p>
            </div>

            <p className="mt-5 text-xs text-[#ADAEB0]">
              Illustrative example only. No live market figures are displayed.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Understanding Valuation
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Your asset balance and its estimated value are different.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Your asset balance represents how much cryptocurrency you hold.
              Its estimated USD value represents what that quantity is worth
              using the applicable market price.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              For example, holding 0.50 BTC does not mean its USD value will
              remain constant. If Bitcoin's market price changes, the
              corresponding estimated wallet value changes as well.
            </p>

            <Link
              to="/markets"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D91222] transition hover:text-red-400"
            >
              Explore Digital Asset Markets
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Important note */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 rounded-2xl border border-amber-400/20 bg-amber-400/[0.04] p-6 sm:flex-row sm:items-start sm:p-8">
          <AlertTriangle
            size={25}
            className="shrink-0 text-amber-400"
          />

          <div>
            <h3 className="font-semibold">
              Important information about portfolio management
            </h3>

            <p className="mt-3 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              The portfolio features described on this page relate to account
              visibility and management tools. They should not be interpreted
              as a promise of investment performance, personalized financial
              advice, or a guarantee against financial loss. Digital asset
              prices fluctuate, and investment risks remain the responsibility
              of the user.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D91222]/10 text-[#D91222]">
            <Layers3 size={27} />
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            Take a closer look at AvendCrest.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#ADAEB0] sm:text-base">
            Explore the platform, review available investment options, and
            discover the tools available for managing your digital asset
            account.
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
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PortfolioManagement;
