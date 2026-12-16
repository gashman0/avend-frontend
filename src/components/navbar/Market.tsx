
import React from "react";
import { Link } from "react-router-dom";
import {
  Bitcoin,
  Coins,
  Activity,
  Wallet,
  CircleDollarSign,
  TrendingUp,
  BarChart3,
  Clock3,
  ArrowRight,
  Bell,
  ShieldAlert,
  Globe2,
} from "lucide-react";

const assets = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    description: "The first widely adopted cryptocurrency.",
    icon: Bitcoin,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    description: "A blockchain network supporting smart contracts.",
    icon: Coins,
  },
  {
    symbol: "SOL",
    name: "Solana",
    description: "A blockchain network designed for fast transactions.",
    icon: Activity,
  },
  {
    symbol: "BNB",
    name: "BNB",
    description: "The native asset of the BNB ecosystem.",
    icon: CircleDollarSign,
  },
  {
    symbol: "USDT",
    name: "Tether",
    description: "A stablecoin designed to track the US dollar.",
    icon: Wallet,
  },
];

const marketFactors = [
  {
    title: "Supply and Demand",
    description:
      "Buying and selling activity influences the market price of digital assets.",
  },
  {
    title: "Market Sentiment",
    description:
      "Investor expectations, confidence, and market reactions can affect prices.",
  },
  {
    title: "Global Developments",
    description:
      "Economic conditions, technology developments, and regulatory changes can influence the market.",
  },
  {
    title: "Network Activity",
    description:
      "Usage, adoption, and activity within blockchain ecosystems can affect interest in individual assets.",
  },
];

const Markets = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#D91222]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D91222]/30 bg-[#D91222]/10 px-4 py-2 text-sm text-red-300">
              <BarChart3 size={17} />
              Digital Asset Markets
            </div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Explore the world of{" "}
              <span className="text-[#D91222]">digital assets.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              Discover the digital assets supported by AvendCrest, understand
              the factors that influence their markets, and learn why market
              movements matter when managing your digital asset portfolio.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/#investment-plans"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold transition hover:bg-red-700"
              >
                Explore Investment Plans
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
        </div>
      </section>

      {/* Market data placeholder */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#10141c]">
          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-xs font-medium text-amber-300">
                <Clock3 size={14} />
                Live market data coming soon
              </div>

              <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                Market insights are on the way.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-[#ADAEB0] sm:text-base">
                We're preparing a market overview experience where you will
                be able to explore cryptocurrency prices, review historical
                movements, and follow supported digital assets in one place.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#ADAEB0]">
                Live prices, market charts, and percentage changes are not
                available on this page yet.
              </p>
            </div>

            <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-[#D91222]/20 bg-[#D91222]/10 text-[#D91222]">
              <TrendingUp size={52} strokeWidth={1.4} />
            </div>
          </div>

          <div className="grid border-t border-white/10 sm:grid-cols-3">
            {[
              "Live asset prices",
              "Historical price charts",
              "Market performance insights",
            ].map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 border-b border-white/10 px-6 py-5 text-sm text-[#ADAEB0] last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <Clock3 size={17} className="shrink-0 text-[#D91222]" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported assets */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Supported Assets
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Explore the assets available on AvendCrest.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Get familiar with the cryptocurrencies currently supported by
              our platform.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((asset) => {
              const Icon = asset.icon;

              return (
                <article
                  key={asset.symbol}
                  className="rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6 transition hover:border-[#D91222]/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                      <Icon size={24} />
                    </div>

                    <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#ADAEB0]">
                      {asset.symbol}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">{asset.name}</h3>

                  <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                    {asset.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-7 text-xs leading-6 text-[#ADAEB0]">
            Asset availability and supported networks are subject to the
            options displayed in your AvendCrest account.
          </p>
        </div>
      </section>

      {/* Understanding markets */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Understanding the Market
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              What influences cryptocurrency prices?
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Cryptocurrency markets are influenced by a combination of
              economic, technological, and market-specific factors. Prices
              can move quickly, and different assets may react differently
              to the same developments.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Understanding these influences can help users interpret market
              movements and make more informed decisions about their digital
              asset exposure.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {marketFactors.map((factor, index) => (
              <div
                key={factor.title}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#1c2635] p-6"
              >
                <span className="text-sm font-bold text-[#D91222]">
                  0{index + 1}
                </span>

                <h3 className="mt-5 font-semibold">{factor.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wallet valuation */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#10141c] p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#ADAEB0]">Illustrative example</p>
                <h3 className="mt-1 text-xl font-bold">Wallet valuation</h3>
              </div>

              <Wallet size={25} className="text-[#D91222]" />
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0f1115]/70 p-5">
              <p className="text-sm text-[#ADAEB0]">Asset balance</p>
              <p className="mt-2 text-3xl font-bold">0.50 BTC</p>
              <p className="mt-2 text-xs text-[#ADAEB0]">
                Example quantity only
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#0f1115]/70 p-5">
              <p className="text-sm text-[#ADAEB0]">Estimated USD value</p>
              <p className="mt-2 text-2xl font-bold text-[#D91222]">
                Depends on market price
              </p>
              <p className="mt-2 text-xs leading-6 text-[#ADAEB0]">
                The estimated value changes as the market price of BTC changes.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Your Digital Asset Portfolio
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Understand the difference between asset balance and market value.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Your cryptocurrency balance represents the quantity of an asset
              held in your wallet. Its estimated USD value is calculated using
              a market price.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              For example, if you hold 0.50 BTC, the BTC quantity can remain
              the same while its estimated USD value changes as Bitcoin's
              market price moves.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              This is why it is useful to understand both your asset balances
              and their corresponding market values.
            </p>
          </div>
        </div>
      </section>

      {/* Risk awareness */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="rounded-3xl border border-amber-400/20 bg-amber-400/[0.04] p-7 sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
              <ShieldAlert size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Understand the risks of digital asset markets.
              </h2>

              <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
                Digital asset prices can be highly volatile. Market movements
                may result in significant gains or losses, including the
                possibility of losing some or all of the funds invested.
                Historical performance does not guarantee future results.
                Always understand the risks before making an investment
                decision.
              </p>

              <Link
                to="/security"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D91222] hover:text-red-400"
              >
                Learn about security
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D91222]/10 text-[#D91222]">
            <Globe2 size={27} />
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            Explore digital asset investing with AvendCrest.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#ADAEB0] sm:text-base">
            Discover available investment plans and learn how to manage your
            supported digital assets through the platform.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold transition hover:bg-red-700"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/faqs"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:border-[#D91222] hover:text-[#D91222]"
            >
              Browse FAQs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Markets;
