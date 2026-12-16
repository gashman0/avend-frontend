import React from "react";

const advantages = [
  {
    number: "01",
    icon: "◈",
    title: "Multiple digital assets",
    description:
      "Fund your AvendCrest wallet using supported cryptocurrencies, including Bitcoin, Ethereum, Solana, BNB and USDT. Additional assets may be introduced as the platform evolves.",
  },
  {
    number: "02",
    icon: "↗",
    title: "Wallet value visibility",
    description:
      "Keep track of your supported crypto holdings and their changing market values from your personal dashboard.",
  },
  {
    number: "03",
    icon: "◎",
    title: "Clearly defined investment plans",
    description:
      "Explore investment options with stated ROI percentages, durations, minimum investments and maximum investment limits before making a decision.",
  },
  {
    number: "04",
    icon: "▤",
    title: "Investment tracking",
    description:
      "Follow your investments through your dashboard and keep track of their progress and maturity information.",
  },
  {
    number: "05",
    icon: "↻",
    title: "Wallet credit at maturity",
    description:
      "When an investment reaches the end of its specified term, the principal and earned ROI are credited to your wallet according to the applicable plan terms.",
  },
  {
    number: "06",
    icon: "⇧",
    title: "Withdrawal access",
    description:
      "You can submit withdrawal requests whenever you need to, subject to the platform's applicable withdrawal requirements and processing procedures.",
  },
];

const planConsiderations = [
  {
    title: "Daily ROI",
    description:
      "Review the daily ROI percentage stated for each available investment plan.",
  },
  {
    title: "Investment duration",
    description:
      "Understand how long your funds will remain committed to a selected plan.",
  },
  {
    title: "Investment limits",
    description:
      "Check the minimum and maximum amount permitted for each plan.",
  },
  {
    title: "Maturity terms",
    description:
      "Understand when principal and earned ROI are scheduled to be credited to your wallet.",
  },
];

const Advantages: React.FC = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15181e] font-sans text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_35%,rgba(217,18,34,0.14),transparent_48%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D91222] sm:text-sm">
              The AvendCrest experience
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              More visibility. More ways to{" "}
              <span className="text-[#D91222]">manage your crypto.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              Explore a platform that brings supported digital assets,
              cryptocurrency wallet management and structured investment
              opportunities together in one place.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="/signup"
                className="inline-flex items-center justify-center rounded-md bg-[#D91222] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
              >
                Create an Account
                <span className="ml-3" aria-hidden="true">
                  →
                </span>
              </a>

              <a
                href="/#investment-plans"
                className="inline-flex items-center justify-center rounded-md border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
              >
                Explore Investment Plans
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            Why AvendCrest
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Features designed around your crypto investment journey.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#ADAEB0] sm:text-base">
            From managing your supported digital assets to understanding your
            investment terms, AvendCrest brings important parts of the
            experience into one platform.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item) => (
            <article
              key={item.number}
              className="group rounded-xl border border-white/10 bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D91222]/50 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#D91222]/10 text-2xl text-[#D91222]">
                  {item.icon}
                </div>

                <span className="text-sm font-semibold tracking-widest text-white/25">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-7 text-lg font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Investment plan clarity */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Understand before you invest
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Know the terms of your investment plan.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Investment plans can have different terms and requirements.
              AvendCrest presents important plan details so users can review the
              stated conditions before selecting an investment.
            </p>

            <a
              href="/#investment-plans"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#D91222]"
            >
              View Available Plans
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-[#1c2635] to-[#191f2a] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white">What to review</h3>

            <div className="mt-7 space-y-6">
              {planConsiderations.map((item, index) => (
                <div key={item.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D91222]/10 text-xs font-bold text-[#D91222]">
                    0{index + 1}
                  </span>

                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-[#ADAEB0]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Wallet and investment experience */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Your personal dashboard
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Keep your wallet and investments within reach.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Your AvendCrest dashboard brings together your wallet information
              and investment activity, giving you a place to follow your
              balances, monitor market-value changes and review your investment
              progress.
            </p>

            <a
              href="/register"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#D91222] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
            >
              Get Started
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1c2635] to-[#191f2a] p-6 sm:p-9">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#D91222]/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs text-[#ADAEB0]">Dashboard overview</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    Your investment activity
                  </h3>
                </div>

                <span className="rounded-full bg-[#D91222]/10 px-3 py-1 text-xs font-medium text-[#D91222]">
                  AvendCrest
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-[#0f1115]/70 p-4">
                  <p className="text-xs text-[#ADAEB0]">Wallet</p>
                  <p className="mt-2 text-base font-semibold text-white">
                    Asset balances
                  </p>
                </div>

                <div className="rounded-lg bg-[#0f1115]/70 p-4">
                  <p className="text-xs text-[#ADAEB0]">Investments</p>
                  <p className="mt-2 text-base font-semibold text-white">
                    Active plans
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-[#0f1115]/70 p-5">
                <p className="text-xs text-[#ADAEB0]">Investment monitoring</p>

                <div className="mt-5 flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-white/10">
                    <div className="h-full w-2/3 rounded-full bg-[#D91222]" />
                  </div>
                  <span className="text-xs text-[#ADAEB0]">Progress view</span>
                </div>
              </div>

              <p className="mt-4 text-[10px] leading-5 text-[#777b83]">
                Illustrative dashboard representation, not a live account or
                actual investment data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(217,18,34,0.16),transparent_60%)]" />

        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-28">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Explore what AvendCrest has to offer.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
            Discover supported assets, review available investment plans and
            take the time to understand the terms before getting started.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/register"
              className="rounded-md bg-[#D91222] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
            >
              Create an Account
            </a>

            <a
              href="/investment-plans"
              className="rounded-md border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              Explore Plans
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Advantages;
