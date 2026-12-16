
import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  TrendingUp,
  BarChart3,
  Lightbulb,
  ShieldCheck,
  Bitcoin,
  Wallet,
  Coins,
  ArrowRight,
  CircleDollarSign,
  Globe2,
  Activity,
  GraduationCap,
  AlertTriangle,
  Layers3,
} from "lucide-react";

const insights = [
  {
    icon: Bitcoin,
    category: "Digital Assets",
    title: "Understanding Cryptocurrency",
    description:
      "Learn what cryptocurrencies are, how blockchain technology works, and what makes digital assets different from traditional currencies.",
    link: "https://bitcoin.org/en/",
    linkLabel: "Explore Bitcoin basics",
  },
  {
    icon: BarChart3,
    category: "Market Knowledge",
    title: "Understanding Market Movements",
    description:
      "Explore how supply and demand, market sentiment, trading activity, and global developments influence cryptocurrency prices.",
    link: "/markets",
    linkLabel: "Explore Markets",
  },
  {
    icon: Wallet,
    category: "Portfolio Education",
    title: "Understanding Digital Asset Valuation",
    description:
      "Understand the difference between the quantity of cryptocurrency held in a wallet and its estimated value in a reference currency.",
    link: "/portfolio-management",
    linkLabel: "Portfolio Management",
  },
  {
    icon: ShieldCheck,
    category: "Risk Awareness",
    title: "Managing Digital Asset Risks",
    description:
      "Learn about market volatility, wallet security, transaction risks, and the possibility of financial loss.",
    link: "/risk-disclosure",
    linkLabel: "Read Risk Disclosure",
  },
];

const concepts = [
  {
    icon: TrendingUp,
    title: "Risk and Return",
    description:
      "Higher potential returns are often associated with greater uncertainty. Understand the risks involved before committing funds.",
  },
  {
    icon: CircleDollarSign,
    title: "Asset Diversification",
    description:
      "Learn why holding different assets can create different exposures and why diversification does not eliminate investment risk.",
  },
  {
    icon: Activity,
    title: "Market Volatility",
    description:
      "Understand why digital asset prices can change rapidly and how volatility affects estimated portfolio values.",
  },
  {
    icon: Globe2,
    title: "Global Market Developments",
    description:
      "Explore how economic conditions, technology developments, and regulatory changes can influence digital asset markets.",
  },
];

const FinancialInsights = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#D91222]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D91222]/30 bg-[#D91222]/10 px-4 py-2 text-sm text-red-300">
              <GraduationCap size={17} />
              Financial Education
            </div>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Knowledge for{" "}
              <span className="text-[#D91222]">informed decisions.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              Explore educational resources designed to help you understand
              digital assets, cryptocurrency markets, investment concepts,
              and the risks associated with digital asset investing.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#insights"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold transition hover:bg-red-700"
              >
                Explore Insights
                <ArrowRight size={18} />
              </a>

              <Link
                to="/markets"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:border-[#D91222] hover:text-[#D91222]"
              >
                Explore Markets
              </Link>
            </div>
          </div>

          {/* Educational illustration */}
          <div className="relative">
            <div className="absolute inset-0 rounded-3xl bg-[#D91222]/10 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#10141c] p-7 shadow-2xl sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm text-[#ADAEB0]">
                    AvendCrest Learning
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    Financial Insights
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                  <BookOpen size={24} />
                </div>
              </div>

              <div className="mt-7 space-y-4">
                {[
                  {
                    icon: Bitcoin,
                    title: "Digital Assets",
                    description: "Understand cryptocurrency fundamentals.",
                  },
                  {
                    icon: BarChart3,
                    title: "Market Knowledge",
                    description: "Learn how digital asset markets work.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Risk Awareness",
                    description: "Recognize potential investment risks.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-6 text-[#ADAEB0]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-xl border border-[#D91222]/20 bg-[#D91222]/5 p-4">
                <p className="text-sm font-semibold text-white">
                  Learn before you invest.
                </p>
                <p className="mt-1 text-xs leading-6 text-[#ADAEB0]">
                  Knowledge is an important part of understanding financial
                  decisions and risk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Why Financial Insights Matter
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Better understanding starts with better information.
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            <p>
              Digital asset markets are constantly evolving. Understanding
              their underlying technology, market behavior, and associated
              risks can help users make more informed decisions.
            </p>

            <p>
              AvendCrest's Financial Insights page is intended to provide
              educational information that helps users become more familiar
              with the digital asset environment.
            </p>

            <p>
              Our goal is to make important financial concepts easier to
              understand without suggesting that any particular investment
              outcome is guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* Featured insights */}
      <section id="insights" className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Explore Financial Knowledge
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Topics worth understanding.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Explore key areas of digital asset and investment education.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {insights.map((insight) => {
              const Icon = insight.icon;
              const isExternal = insight.link.startsWith("http");

              return (
                <article
                  key={insight.title}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#1c2635] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D91222]/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                      <Icon size={23} />
                    </div>

                    <span className="text-xs font-medium text-[#ADAEB0]">
                      {insight.category}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-semibold">
                    {insight.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                    {insight.description}
                  </p>

                  {isExternal ? (
                    <a
                      href={insight.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D91222] transition hover:text-red-400"
                    >
                      {insight.linkLabel}
                      <ArrowRight size={17} />
                    </a>
                  ) : (
                    <Link
                      to={insight.link}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D91222] transition hover:text-red-400"
                    >
                      {insight.linkLabel}
                      <ArrowRight size={17} />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key concepts */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            Important Concepts
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Build your financial knowledge.
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            A few important concepts can help you better understand the
            digital asset environment.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {concepts.map((concept) => {
            const Icon = concept.icon;

            return (
              <article
                key={concept.title}
                className="rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                  <Icon size={23} />
                </div>

                <h3 className="mt-6 font-semibold">{concept.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                  {concept.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Learning principles */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Our Approach
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Learn, understand, and evaluate.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Financial education is not about predicting every market
              movement. It is about understanding available information,
              recognizing uncertainty, and considering the risks associated
              with financial decisions.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Learn the fundamentals",
                description:
                  "Understand the assets, technologies, and concepts involved.",
              },
              {
                title: "Evaluate available information",
                description:
                  "Review market conditions, investment terms, and relevant risks.",
              },
              {
                title: "Make informed decisions",
                description:
                  "Consider your own circumstances before committing funds.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6"
              >
                <span className="text-2xl font-bold text-[#D91222]">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 rounded-2xl border border-amber-400/20 bg-amber-400/[0.04] p-6 sm:flex-row sm:items-start sm:p-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
            <AlertTriangle size={24} />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              Educational information only
            </h3>

            <p className="mt-3 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              The information on this page is provided for general educational
              purposes. It is not personalized financial, investment, legal,
              or tax advice, and should not be relied upon as a recommendation
              to buy, sell, or hold any digital asset. Digital asset
              investments involve risk, and you may lose some or all of your
              invested capital.
            </p>

            <Link
              to="/risk-disclosure"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D91222] hover:text-red-400"
            >
              Read our Risk Disclosure
              <ArrowRight size={17} />
            </Link>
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
            Continue exploring AvendCrest.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#ADAEB0] sm:text-base">
            Explore the markets, understand how the platform works, and review
            the investment options available to eligible users.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/markets"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold transition hover:bg-red-700"
            >
              Explore Markets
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

export default FinancialInsights;
