
import React from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  TrendingDown,
  Bitcoin,
  ShieldAlert,
  Wallet,
  Network,
  Clock,
  Scale,
  ArrowRight,
  FileText,
  CircleAlert,
  LockKeyhole,
} from "lucide-react";

const riskSections = [
  {
    id: "market-volatility",
    icon: TrendingDown,
    title: "1. Cryptocurrency Market Volatility",
    paragraphs: [
      "Cryptocurrency markets can experience significant price fluctuations over short periods. The value of digital assets may rise or fall rapidly due to market demand, investor sentiment, economic developments, technological changes, regulatory announcements, and other factors.",
      "A digital asset's market value at the time you acquire it may differ substantially from its value at a later date. You may receive less value than you originally committed.",
      "Past market performance does not guarantee future results.",
    ],
  },
  {
    id: "loss-of-capital",
    icon: CircleAlert,
    title: "2. Risk of Financial Loss",
    paragraphs: [
      "Participation in digital asset-related investments involves financial risk. You may lose some or all of the funds committed to an investment.",
      "You should never invest money that you cannot afford to lose or rely on projected investment outcomes to meet essential financial obligations.",
      "Consider your financial position, investment objectives, and tolerance for risk before committing funds.",
    ],
  },
  {
    id: "investment-plans",
    icon: TrendingDown,
    title: "3. Investment Plan Risks",
    paragraphs: [
      "AvendCrest may offer investment plans with specified amounts, durations, and stated daily ROI figures. These terms should be reviewed carefully before an investment is confirmed.",
      "Projected ROI and estimated returns are calculations based on the terms displayed for a particular plan. They should not be interpreted as a guarantee that an investment will achieve a particular financial outcome.",
      "Investment funds may be subject to restrictions during an active investment period. Early access to committed principal may be limited by the applicable plan terms.",
      "Before investing, understand the plan duration, applicable conditions, maturity process, and withdrawal requirements.",
    ],
  },
  {
    id: "digital-assets",
    icon: Bitcoin,
    title: "4. Digital Asset Risks",
    paragraphs: [
      "Digital assets are different from traditional currencies and financial instruments. They may not be supported by a central bank or government, and their value can be affected by market and technology-related developments.",
      "The cryptocurrency ecosystem may be affected by software vulnerabilities, protocol changes, cyberattacks, network disruptions, regulatory developments, and other unexpected events.",
      "Some digital assets may experience reduced liquidity, loss of market demand, or substantial reductions in value.",
    ],
  },
  {
    id: "blockchain",
    icon: Network,
    title: "5. Blockchain and Transaction Risks",
    paragraphs: [
      "Digital asset transfers take place on blockchain networks that operate independently of AvendCrest.",
      "Transactions may be delayed because of network congestion, confirmation requirements, technical interruptions, or other network conditions.",
      "Blockchain transactions are generally difficult or impossible to reverse once confirmed. Sending funds to an incorrect wallet address or through an unsupported network may result in permanent loss.",
      "Always verify the destination address, asset, and network before confirming a transfer.",
    ],
  },
  {
    id: "wallet",
    icon: Wallet,
    title: "6. Wallet and Custody Risks",
    paragraphs: [
      "The storage, management, and transfer of digital assets involve risks relating to wallet technology, private keys, access credentials, and third-party infrastructure.",
      "Unauthorized access, compromised credentials, lost recovery information, or security incidents may result in the loss of digital assets.",
      "Users should protect their login details, avoid suspicious links, use secure devices, and never disclose private keys or wallet recovery phrases.",
    ],
  },
  {
    id: "liquidity",
    icon: Clock,
    title: "7. Liquidity and Withdrawal Risks",
    paragraphs: [
      "The ability to convert or transfer digital assets may depend on market liquidity, blockchain network availability, platform procedures, and applicable restrictions.",
      "Withdrawal requests may require processing or review, and the time required to complete a request may vary.",
      "Funds committed to an active investment plan may be subject to the conditions of that plan. Users should review the withdrawal rules before confirming an investment.",
    ],
  },
  {
    id: "stablecoins",
    icon: Scale,
    title: "8. Stablecoin Risks",
    paragraphs: [
      "Stablecoins such as USDT are designed to maintain a value linked to a reference currency, commonly the US dollar. However, their market price may fluctuate and may temporarily or materially differ from the intended reference value.",
      "Stablecoins may also be exposed to issuer, reserve, redemption, regulatory, liquidity, and blockchain-related risks.",
      "Holding a stablecoin does not eliminate the possibility of financial loss.",
    ],
  },
  {
    id: "technology",
    icon: ShieldAlert,
    title: "9. Technology and Operational Risks",
    paragraphs: [
      "Access to digital asset platforms depends on internet connectivity, software systems, external infrastructure, and blockchain networks.",
      "System maintenance, service interruptions, software defects, cyber incidents, or third-party service failures may affect the availability or functionality of certain platform features.",
      "Although appropriate safeguards should be used, no online platform can guarantee uninterrupted service or complete protection against every security threat.",
    ],
  },
  {
    id: "regulatory",
    icon: Scale,
    title: "10. Regulatory and Legal Risks",
    paragraphs: [
      "Laws and regulatory requirements relating to digital assets differ between countries and may change over time.",
      "Changes in applicable laws, government policies, or regulatory interpretations may affect the availability, use, or treatment of digital asset services.",
      "Users are responsible for understanding the laws and obligations applicable to them, including any tax obligations arising from their digital asset activities.",
    ],
  },
  {
    id: "independent",
    icon: FileText,
    title: "11. Independent Financial Decisions",
    paragraphs: [
      "Information presented on the AvendCrest platform is intended to explain platform features and investment plan terms.",
      "Unless expressly agreed otherwise in a separate written arrangement, platform information should not be treated as individualized financial, investment, tax, or legal advice.",
      "You are responsible for your own investment decisions and should seek independent professional advice where appropriate.",
    ],
  },
];

const RiskDisclosure = () => {
  return (
    <main className="min-h-screen bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#D91222]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-amber-500/5 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2 text-sm text-amber-300">
            <AlertTriangle size={17} />
            Important Investment Information
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Understand the{" "}
            <span className="text-[#D91222]">risks.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
            Digital assets and cryptocurrency-related investments involve
            risks. Understanding these risks is an important part of making
            informed financial decisions.
          </p>

          <p className="mt-8 text-sm text-[#ADAEB0]">
            Effective date: [Insert effective date]
          </p>
        </div>
      </section>

      {/* Main warning */}
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:px-12">
        <div className="rounded-2xl border border-red-500/25 bg-red-500/[0.05] p-6 sm:p-8">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <AlertTriangle size={25} />
            </div>

            <div>
              <h2 className="text-lg font-bold">
                You could lose some or all of your investment.
              </h2>

              <p className="mt-3 text-sm leading-8 text-[#ADAEB0] sm:text-base">
                Cryptocurrency prices can be highly volatile. Investment
                outcomes are uncertain, and there is no guarantee that you
                will recover the amount you commit. Only proceed after
                understanding the relevant risks and considering whether the
                investment is appropriate for your circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Risk summary cards */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {[
          {
            icon: TrendingDown,
            title: "Market Volatility",
            description: "Digital asset values can change significantly.",
          },
          {
            icon: Wallet,
            title: "Capital Risk",
            description: "You may lose part or all of your invested funds.",
          },
          {
            icon: Network,
            title: "Transaction Risk",
            description: "Blockchain transfers may be irreversible.",
          },
          {
            icon: LockKeyhole,
            title: "Security Risk",
            description: "Compromised credentials can expose your assets.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#1c2635] p-6"
            >
              <Icon size={24} className="text-[#D91222]" />
              <h3 className="mt-5 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Detailed disclosure */}
      <section className="mx-auto max-w-5xl space-y-5 px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            Risk Factors
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Risks you should understand.
          </h2>

          <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
            The following information highlights important risks associated
            with digital asset activities and investment features available
            through AvendCrest. It is not an exhaustive list of every possible
            risk.
          </p>
        </div>

        {riskSections.map((section) => {
          const Icon = section.icon;

          return (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                  <Icon size={22} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-bold sm:text-xl">
                    {section.title}
                  </h3>

                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm leading-8 text-[#ADAEB0] sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Final acknowledgement */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D91222]/10 text-[#D91222]">
              <ShieldAlert size={27} />
            </div>

            <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
              Make informed decisions.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Take time to understand the nature of digital assets, the terms
              of each investment plan, and the possibility of financial loss.
              Do not rely solely on projected returns when making investment
              decisions.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/terms-of-service"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-[#D91222] hover:text-[#D91222]"
              >
                Terms of Service
              </Link>

              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-[#D91222] hover:text-[#D91222]"
              >
                How It Works
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-5 py-3 text-sm font-semibold transition hover:bg-red-700"
              >
                Contact Us
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default RiskDisclosure;
