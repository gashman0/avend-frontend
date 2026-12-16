
import React from "react";

const supportedAssets = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    description: "A widely established digital asset.",
    icon: "₿",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    description: "A major blockchain ecosystem and digital asset.",
    icon: "Ξ",
  },
  {
    symbol: "SOL",
    name: "Solana",
    description: "A blockchain network supporting digital assets and applications.",
    icon: "◎",
  },
  {
    symbol: "BNB",
    name: "BNB",
    description: "The native digital asset of the BNB ecosystem.",
    icon: "◆",
  },
  {
    symbol: "USDT",
    name: "Tether",
    description: "A stablecoin designed to track the US dollar.",
    icon: "₮",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Get started by creating an AvendCrest account and accessing your personal dashboard.",
  },
  {
    number: "02",
    title: "Fund your wallet",
    description:
      "Deposit using one of the supported cryptocurrencies and monitor your wallet balance.",
  },
  {
    number: "03",
    title: "Choose an investment plan",
    description:
      "Explore the available plans, compare their stated ROI, duration and investment requirements, and choose an option.",
  },
  {
    number: "04",
    title: "Track your investment",
    description:
      "Follow your investment through your dashboard while it runs for its specified duration.",
  },
  {
    number: "05",
    title: "Receive your funds",
    description:
      "At maturity, the principal and earned ROI are credited to your wallet according to the applicable plan terms.",
  },
  {
    number: "06",
    title: "Request a withdrawal",
    description:
      "Request a withdrawal from your wallet whenever you need to, subject to the applicable withdrawal requirements.",
  },
];

const Overview: React.FC = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15181e] font-sans text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(217,18,34,0.13),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D91222] sm:text-sm">
              Discover AvendCrest
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A clearer way to explore{" "}
              <span className="text-[#D91222]">
                crypto investments.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              AvendCrest brings cryptocurrency wallet management and
              structured investment plans together in one platform. Fund
              your wallet, explore available plans and follow your investment
              journey from your personal dashboard.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="/signup"
                className="inline-flex items-center justify-center rounded-md bg-[#D91222] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
              >
                Create an Account
                <span className="ml-3" aria-hidden="true">→</span>
              </a>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-md border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
              >
                Explore How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              About AvendCrest
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Bringing your crypto journey into one place.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            <p>
              AvendCrest is a cryptocurrency investment platform designed
              around digital asset wallet management and structured
              investment opportunities.
            </p>

            <p>
              Users can fund their wallets with supported cryptocurrencies,
              monitor the changing market value of their holdings and explore
              investment plans with clearly stated terms.
            </p>

            <p>
              Our platform is designed to make the investment process easier
              to follow, from funding a wallet and selecting a plan to
              tracking an investment and requesting a withdrawal.
            </p>
          </div>
        </div>
      </section>

      {/* Supported assets */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Supported digital assets
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Start with established cryptocurrencies.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#ADAEB0] sm:text-base">
              AvendCrest currently supports five digital assets for wallet
              funding and balance tracking, with additional assets planned
              for future integration.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {supportedAssets.map((asset) => (
              <div
                key={asset.symbol}
                className="rounded-xl border border-white/10 bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-5 text-center transition-colors hover:border-white/20 sm:p-6"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-2xl font-semibold text-[#D91222]">
                  {asset.icon}
                </div>

                <h3 className="mt-4 font-semibold text-white">
                  {asset.name}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#D91222]">
                  {asset.symbol}
                </p>

                <p className="mt-3 text-xs leading-6 text-[#ADAEB0]">
                  {asset.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            The process
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            How AvendCrest works
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#ADAEB0] sm:text-base">
            From your first deposit to investment maturity, here's an overview
            of the process.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-xl border border-white/10 bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-6 sm:p-7"
            >
              <span className="text-sm font-bold tracking-widest text-[#D91222]">
                {step.number}
              </span>

              <h3 className="mt-5 text-lg font-semibold text-white">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Investment plans */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Investment opportunities
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Choose a plan with terms you can understand.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Each AvendCrest investment plan has its own stated ROI,
              investment duration and funding requirements. Review the
              available details carefully before choosing a plan.
            </p>

            <a
              href="/investment-plans"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#D91222]"
            >
              Explore Investment Plans
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-[#1c2635] to-[#191f2a] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#D91222]/10 text-xl text-[#D91222]">
                ↗
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Understand your plan
                </h3>
                <p className="mt-1 text-xs text-[#ADAEB0]">
                  Review the details before investing.
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              {[
                ["ROI", "The stated return rate"],
                ["Duration", "The investment term"],
                ["Investment range", "Minimum and maximum amounts"],
                ["Maturity", "Principal and earned ROI credited to your wallet"],
              ].map(([label, description]) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-5 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-white">
                    {label}
                  </span>
                  <span className="max-w-[60%] text-right text-xs leading-6 text-[#ADAEB0]">
                    {description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(217,18,34,0.16),transparent_60%)]" />

        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-28">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to explore AvendCrest?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
            Create your account to explore supported digital assets,
            manage your wallet and discover available investment plans.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/signup"
              className="rounded-md bg-[#D91222] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
            >
              Get Started
            </a>

            <a
              href="/login"
              className="rounded-md border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              Sign In
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Overview;
