
import React from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  ShieldCheck,
  UserRound,
  Wallet,
  TrendingUp,
  AlertTriangle,
  Scale,
  Mail,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of These Terms",
    paragraphs: [
      "Welcome to AvendCrest. These Terms of Service govern your access to and use of the AvendCrest website, platform, and related services.",
      "By creating an account or using the platform, you acknowledge that you have read and understood these Terms and agree to be bound by them.",
      "If you do not agree with these Terms, you should not access or use the platform.",
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility",
    paragraphs: [
      "You may only use AvendCrest if you are legally permitted to access digital asset-related services under the laws applicable to you.",
      "You are responsible for determining whether your use of the platform is lawful in your country or jurisdiction.",
      "AvendCrest may restrict access where required by applicable laws, platform requirements, or operational considerations.",
    ],
  },
  {
    id: "accounts",
    title: "3. User Accounts",
    paragraphs: [
      "You must provide accurate and complete information when registering for an account and keep your account information reasonably up to date.",
      "You are responsible for maintaining the confidentiality of your login credentials and for activities carried out through your account.",
      "You should notify AvendCrest through its official support channel if you become aware of unauthorized access or suspicious account activity.",
      "You must not create accounts using false information, impersonate another person, or use the platform for unlawful purposes.",
    ],
  },
  {
    id: "services",
    title: "4. Platform Services",
    paragraphs: [
      "AvendCrest provides digital asset-related platform features, which may include supported cryptocurrency wallets, deposits, withdrawals, investment plans, and account activity tracking.",
      "The availability of particular features, assets, investment plans, and supported networks may change over time.",
      "The platform does not represent that every feature will be available at all times or in every location.",
    ],
  },
  {
    id: "assets",
    title: "5. Supported Digital Assets",
    paragraphs: [
      "The platform currently supports certain digital assets, which may include Bitcoin (BTC), Ethereum (ETH), Solana (SOL), BNB, and Tether (USDT).",
      "Supported assets and blockchain networks may be added, changed, or discontinued. You must always verify the asset and network displayed in your account before making a transaction.",
      "Digital asset transfers may be irreversible. Sending assets to an incorrect address or through an unsupported network may result in permanent loss.",
    ],
  },
  {
    id: "deposits",
    title: "6. Deposits and Wallet Balances",
    paragraphs: [
      "Users may fund their platform wallets through the deposit methods and supported digital asset networks made available by AvendCrest.",
      "Deposits may require blockchain confirmations, platform verification, or additional processing before funds become available.",
      "Wallet balances and their displayed estimated fiat values may change as digital asset market prices fluctuate.",
      "You are responsible for checking all transaction details before initiating a transfer.",
    ],
  },
  {
    id: "investments",
    title: "7. Investment Plans",
    paragraphs: [
      "AvendCrest may make investment plans available to eligible users. Each plan may specify its own minimum and maximum investment amounts, stated daily ROI, duration, and other applicable conditions.",
      "You should review the complete details of a plan before confirming an investment. By proceeding, you acknowledge the plan terms presented to you at the time of confirmation.",
      "Investment principal may be committed for the duration of the selected plan and may be subject to restrictions before maturity.",
      "At maturity, the principal and earned ROI are credited to your platform wallet according to the applicable plan terms.",
      "Projected returns and stated ROI figures should not be interpreted as a guarantee of future performance or as a promise that financial loss cannot occur.",
    ],
  },
  {
    id: "withdrawals",
    title: "8. Withdrawals",
    paragraphs: [
      "Users may submit withdrawal requests for eligible available funds through the withdrawal functionality provided by the platform.",
      "Withdrawal requests are subject to applicable platform requirements, verification procedures, processing arrangements, and any relevant restrictions.",
      "Processing times may vary due to operational procedures, blockchain network conditions, and other factors.",
      "You are responsible for ensuring that withdrawal destination addresses and selected networks are correct before submitting a request.",
    ],
  },
  {
    id: "fees",
    title: "9. Fees and Charges",
    paragraphs: [
      "Any applicable platform fees, network charges, or other transaction costs should be displayed or communicated through the relevant platform interface or applicable service terms.",
      "You should review any applicable charges before confirming a transaction.",
    ],
  },
  {
    id: "risks",
    title: "10. Investment and Digital Asset Risks",
    paragraphs: [
      "Digital assets and cryptocurrency-related investments involve substantial risks. Prices can fluctuate significantly, and users may lose some or all of the funds committed.",
      "Blockchain transactions may be irreversible, and network congestion, technical issues, security incidents, or other events may affect transaction processing.",
      "You should understand the risks associated with digital assets and carefully consider your financial circumstances before using investment features.",
      "Please read our Risk Disclosure page before making an investment decision.",
    ],
  },
  {
    id: "prohibited",
    title: "11. Prohibited Activities",
    paragraphs: [
      "You must not use AvendCrest to engage in fraud, money laundering, unauthorized transactions, identity theft, market manipulation, or any other unlawful activity.",
      "You must not interfere with the platform's operation, attempt unauthorized access, distribute malicious software, or exploit platform vulnerabilities.",
      "You must not use another person's account or provide misleading information in connection with platform activities.",
    ],
  },
  {
    id: "suspension",
    title: "12. Account Restrictions and Termination",
    paragraphs: [
      "AvendCrest may restrict, suspend, or terminate access to an account where permitted or required by applicable law or platform policies.",
      "Such action may be necessary in response to suspected unauthorized access, security concerns, prohibited activity, legal obligations, or other legitimate operational reasons.",
      "Any handling of remaining account balances or pending transactions will be subject to applicable law and the relevant platform procedures.",
    ],
  },
  {
    id: "availability",
    title: "13. Platform Availability",
    paragraphs: [
      "We aim to maintain a functional and accessible platform, but uninterrupted availability cannot be guaranteed.",
      "The platform may occasionally be unavailable due to maintenance, technical issues, network interruptions, security measures, or circumstances outside our control.",
      "Features and services may be modified, temporarily suspended, or discontinued where necessary.",
    ],
  },
  {
    id: "third-party",
    title: "14. Third-Party Services",
    paragraphs: [
      "The platform may rely on third-party infrastructure, blockchain networks, service providers, or external websites.",
      "Third-party services may operate under separate terms and policies. AvendCrest does not control every aspect of their operation.",
      "You should review the relevant terms and policies before using independent third-party services.",
    ],
  },
  {
    id: "liability",
    title: "15. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, AvendCrest's liability in connection with the platform and its services will be subject to the limitations and exclusions established in the final legally reviewed version of these Terms.",
      "Nothing in these Terms is intended to exclude liability where such exclusion is prohibited by applicable law.",
    ],
  },
  {
    id: "changes",
    title: "16. Changes to These Terms",
    paragraphs: [
      "AvendCrest may update these Terms to reflect changes in its services, platform operations, or applicable legal requirements.",
      "Updated Terms will be published on this page with a revised effective date.",
      "Your continued use of the platform after updated Terms take effect will be subject to the revised Terms, to the extent permitted by applicable law.",
    ],
  },
  {
    id: "law",
    title: "17. Governing Law and Disputes",
    paragraphs: [
      "These Terms will be governed by the laws of [Insert applicable jurisdiction], subject to any mandatory legal protections that apply to users.",
      "The appropriate procedure and jurisdiction for resolving disputes must be confirmed in the final legally reviewed version of these Terms.",
    ],
  },
  {
    id: "contact",
    title: "18. Contact Information",
    paragraphs: [
      "For questions about these Terms or the use of AvendCrest, contact us through the official contact channel listed on our Contact page.",
    ],
  },
];

const TermsOfService = () => {
  return (
    <main className="min-h-screen bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#D91222]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D91222]/30 bg-[#D91222]/10 px-4 py-2 text-sm text-red-300">
            <Scale size={17} />
            Legal Information
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Terms of <span className="text-[#D91222]">Service.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
            Please read these terms carefully. They explain the conditions
            governing your access to and use of the AvendCrest platform.
          </p>

          <p className="mt-8 text-sm text-[#ADAEB0]">
            Effective date: [Insert effective date]
          </p>
        </div>
      </section>

      {/* Notice */}
      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:px-12">
        <div className="flex gap-4 rounded-2xl border border-amber-400/20 bg-amber-400/[0.04] p-5 sm:p-6">
          <AlertTriangle className="shrink-0 text-amber-400" size={23} />

          <div>
            <h2 className="font-semibold">Important information</h2>
            <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
              Digital asset services involve risk. Please review these Terms
              alongside the Risk Disclosure and Privacy Policy before using
              the platform.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {[
          {
            icon: UserRound,
            title: "Account Responsibilities",
            description: "Keep your account information accurate and secure.",
          },
          {
            icon: Wallet,
            title: "Digital Asset Activity",
            description: "Understand deposit and withdrawal requirements.",
          },
          {
            icon: TrendingUp,
            title: "Investment Terms",
            description: "Review the conditions of every investment plan.",
          },
          {
            icon: ShieldCheck,
            title: "Risk Awareness",
            description: "Understand the risks before committing funds.",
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

      {/* Terms */}
      <section className="mx-auto max-w-5xl space-y-5 px-5 pb-20 sm:px-8 lg:px-12">
        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold sm:text-2xl">
              {section.title}
            </h2>

            <div className="mt-5 space-y-4">
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-8 text-[#ADAEB0] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Footer CTA */}
      <section className="border-t border-white/10 bg-[#0f1115]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <h2 className="text-2xl font-bold">
              Need clarification about these Terms?
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
              Contact our team if you have questions about using AvendCrest.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#D91222] px-5 py-3 text-sm font-semibold transition hover:bg-red-700"
          >
            <Mail size={17} />
            Contact Us
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default TermsOfService;
