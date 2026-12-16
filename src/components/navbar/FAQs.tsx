
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ChevronDown,
  ArrowRight,
  CircleHelp,
  Wallet,
  TrendingUp,
  ShieldCheck,
  UserRound,
  Bitcoin,
  CreditCard,
  MessageCircle,
} from "lucide-react";

const faqCategories = [
  {
    id: "general",
    label: "General",
    icon: CircleHelp,
    questions: [
      {
        question: "What is AvendCrest?",
        answer:
          "AvendCrest is a digital asset investment platform that brings together supported cryptocurrency wallets, investment plans, and account management tools. Users can explore available plans and manage relevant account activity through the platform.",
      },
      {
        question: "How does AvendCrest work?",
        answer:
          "Users create an account, fund their platform wallet using a supported digital asset, review available investment plans, and choose a plan that suits their preferences. During the investment period, users can monitor their investment activity. At maturity, the principal and earned ROI are credited to the platform wallet according to the applicable plan terms.",
      },
      {
        question: "Who can use AvendCrest?",
        answer:
          "Availability depends on applicable laws, regulations, and platform requirements in your location. Users should confirm that they are legally permitted to access digital asset investment services before creating an account or depositing funds.",
      },
      {
        question: "Does AvendCrest have a mobile app?",
        answer:
          "You can access the AvendCrest website through a compatible web browser. Information about any separate mobile application should be obtained from AvendCrest's official announcements.",
      },
    ],
  },
  {
    id: "account",
    label: "Account",
    icon: UserRound,
    questions: [
      {
        question: "How do I create an account?",
        answer:
          "Visit the AvendCrest signup page and follow the registration instructions. Provide the requested information and complete any account setup or verification steps presented to you.",
      },
      {
        question: "I cannot access my account. What should I do?",
        answer:
          "Check that you are using the correct login details. If you have forgotten your password, use the password recovery option on the login page. If you continue to experience problems, contact support through the Contact page.",
      },
      {
        question: "Can I update my account information?",
        answer:
          "Available account profile settings depend on the features currently enabled on the platform. If you cannot update a particular detail, contact support for assistance.",
      },
    ],
  },
  {
    id: "wallets",
    label: "Wallets & Deposits",
    icon: Wallet,
    questions: [
      {
        question: "Which cryptocurrencies does AvendCrest support?",
        answer:
          "The currently supported assets are Bitcoin (BTC), Ethereum (ETH), Solana (SOL), BNB, and Tether (USDT). Supported networks and availability may vary by asset, so always check the deposit instructions displayed in your account before transferring funds.",
      },
      {
        question: "How do I fund my AvendCrest wallet?",
        answer:
          "Log in to your account, open the deposit section, select the asset and supported network, and follow the instructions shown. Make sure the asset and network match the deposit details exactly before sending funds.",
      },
      {
        question: "How long does a deposit take?",
        answer:
          "Deposit processing can depend on the blockchain network, transaction confirmation requirements, and any platform review or processing steps. The exact time may vary, so check your transaction status in your account.",
      },
      {
        question: "What happens if I send funds using the wrong network?",
        answer:
          "Sending an asset through an unsupported or incorrect network can result in delayed or permanently inaccessible funds. Always verify the selected asset, network, and destination address before confirming a transaction. Contact support if you believe you have made an incorrect transfer, but recovery cannot be guaranteed.",
      },
      {
        question: "Can I see the value of my digital assets in my wallet?",
        answer:
          "The platform displays supported asset balances and their corresponding estimated market values. Since cryptocurrency prices fluctuate, displayed values may change over time and may differ from the value at the time of a transaction.",
      },
    ],
  },
  {
    id: "investments",
    label: "Investments & Returns",
    icon: TrendingUp,
    questions: [
      {
        question: "How do investment plans work?",
        answer:
          "Each available plan has its own terms, including a minimum and maximum investment amount, a stated daily ROI, and an investment duration. Review all the details of a plan before confirming an investment.",
      },
      {
        question: "What does daily ROI mean?",
        answer:
          "Daily ROI refers to the daily return rate stated for an investment plan. The projected return displayed for a plan is calculated using its stated rate and duration. Actual investment outcomes are subject to the applicable plan terms and risks; projected figures should not be treated as guaranteed returns.",
      },
      {
        question: "Can I choose more than one investment plan?",
        answer:
          "Your ability to create multiple investments depends on the platform's current investment rules and account requirements. Review the options available in your dashboard or contact support if you need clarification.",
      },
      {
        question: "Can I withdraw my investment before maturity?",
        answer:
          "Withdrawal of funds is subject to the applicable platform requirements and withdrawal process. Investment principal that is committed to an active plan may be subject to that plan's terms. Review the terms before investing and contact support if you need clarification about an active investment.",
      },
      {
        question: "What happens when my investment matures?",
        answer:
          "At the end of the investment term, the principal and earned ROI are credited to your AvendCrest wallet according to the applicable plan terms. You can then review your available wallet balance and submit a withdrawal request through the supported process.",
      },
      {
        question: "Are investment returns guaranteed?",
        answer:
          "Digital asset investments involve risk, and projected or stated ROI figures should not be interpreted as a guarantee of future results. Review the plan details and consider the possibility of financial loss before committing funds.",
      },
    ],
  },
  {
    id: "withdrawals",
    label: "Withdrawals",
    icon: CreditCard,
    questions: [
      {
        question: "How do I request a withdrawal?",
        answer:
          "Log in to your account, open the withdrawal section, and follow the instructions for submitting a request. Check that your destination wallet address and selected network are correct before submitting.",
      },
      {
        question: "Can I withdraw my available wallet balance?",
        answer:
          "You can submit a withdrawal request for eligible available funds, subject to applicable platform requirements, processing procedures, and any relevant restrictions.",
      },
      {
        question: "How long do withdrawals take?",
        answer:
          "Withdrawal processing times can vary depending on platform review, operational processing, and blockchain network conditions. Check your withdrawal status in your account or contact support for an update.",
      },
      {
        question: "Are there withdrawal fees?",
        answer:
          "Any applicable platform or network fees should be reviewed in the withdrawal interface before you confirm a request. Fees may depend on the asset and network selected.",
      },
    ],
  },
  {
    id: "security",
    label: "Security",
    icon: ShieldCheck,
    questions: [
      {
        question: "How can I protect my AvendCrest account?",
        answer:
          "Use a strong, unique password, keep your login credentials private, secure your email account, and avoid logging in through suspicious links. Use any additional account security features made available by the platform.",
      },
      {
        question: "Will AvendCrest ask for my private keys or recovery phrase?",
        answer:
          "Never share your wallet private keys or recovery phrase with anyone claiming to represent AvendCrest. These credentials give control over your wallet and should remain private.",
      },
      {
        question: "What should I do if I notice suspicious activity?",
        answer:
          "Contact AvendCrest through the official Contact page as soon as possible. Include relevant account or transaction information, but never send your password, private keys, recovery phrase, or authentication codes.",
      },
      {
        question: "Where can I learn more about platform security?",
        answer:
          "Visit the AvendCrest Security page for general account safety information and recommendations.",
      },
    ],
  },
];

type FAQQuestion = {
  question: string;
  answer: string;
  categoryLabel?: string;
};

const FAQs = () => {
  const [activeCategory, setActiveCategory] = useState("general");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const currentCategory = faqCategories.find(
    (category) => category.id === activeCategory
  );

const filteredQuestions = useMemo<FAQQuestion[]>(() => {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  if (!normalizedSearch) {
    return currentCategory?.questions ?? [];
  }

  return faqCategories.flatMap((category) =>
    category.questions
      .filter(
        (item) =>
          item.question.toLowerCase().includes(normalizedSearch) ||
          item.answer.toLowerCase().includes(normalizedSearch)
      )
      .map((item) => ({
        question: item.question,
        answer: item.answer,
        categoryLabel: category.label,
      }))
  );
}, [activeCategory, currentCategory, searchTerm]);

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setOpenQuestion(null);
    setSearchTerm("");
  };

  const toggleQuestion = (question: string) => {
    setOpenQuestion((previous) =>
      previous === question ? null : question
    );
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -right-32 -top-40 h-[480px] w-[480px] rounded-full bg-[#D91222]/10 blur-[130px]" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D91222]/10 text-[#D91222]">
            <CircleHelp size={28} />
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D91222]">
            Help Center
          </p>

          <h1 className="mt-5 text-4xl font-bold sm:text-5xl lg:text-6xl">
            Frequently Asked{" "}
            <span className="text-[#D91222]">Questions.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
            Find answers to common questions about your AvendCrest account,
            digital asset wallets, investment plans, deposits, and withdrawals.
          </p>

          <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-xl border border-white/10 bg-[#191f2a] px-4 py-3.5 focus-within:border-[#D91222]/60">
            <Search size={20} className="shrink-0 text-[#ADAEB0]" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setOpenQuestion(null);
              }}
              placeholder="Search for an answer..."
              aria-label="Search frequently asked questions"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#777d87]"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="shrink-0 text-xs text-[#ADAEB0] transition hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* FAQ content */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          {/* Categories */}
          <aside>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#ADAEB0]">
              Browse by category
            </h2>

            <div className="flex gap-2 overflow-x-auto pb-3 lg:flex-col lg:overflow-visible">
              {faqCategories.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryChange(category.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition lg:w-full ${
                      isActive
                        ? "border-[#D91222]/40 bg-[#D91222]/10 text-white"
                        : "border-white/10 bg-[#191f2a]/60 text-[#ADAEB0] hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={isActive ? "text-[#D91222]" : ""}
                    />
                    {category.label}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Questions */}
          <div>
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm text-[#D91222]">
                  {searchTerm ? "Search results" : "Frequently asked questions"}
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  {searchTerm ? "Matching answers" : currentCategory?.label}
                </h2>
              </div>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[#ADAEB0]">
                {filteredQuestions.length}{" "}
                {filteredQuestions.length === 1 ? "question" : "questions"}
              </span>
            </div>

            {filteredQuestions.length > 0 ? (
              <div className="space-y-3">
                {filteredQuestions.map((item) => {
                  const isOpen = openQuestion === item.question;

                  return (
                    <article
                      key={item.question}
                      className={`overflow-hidden rounded-2xl border transition ${
                        isOpen
                          ? "border-[#D91222]/40 bg-[#191f2a]"
                          : "border-white/10 bg-[#191f2a]/60 hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleQuestion(item.question)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                      >
                        <span className="font-semibold leading-7 text-white">
                          {item.question}
                        </span>

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                            isOpen
                              ? "bg-[#D91222] text-white"
                              : "bg-white/5 text-[#ADAEB0]"
                          }`}
                        >
                          <ChevronDown
                            size={19}
                            className={`transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-white/10 px-5 pb-6 pt-5 sm:px-6">
                          {"categoryLabel" in item && (
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#D91222]">
                              {item.categoryLabel}
                            </p>
                          )}

                          <p className="text-sm leading-8 text-[#ADAEB0]">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#191f2a]/60 px-6 py-14 text-center">
                <Search
                  size={30}
                  className="mx-auto text-[#ADAEB0]"
                />

                <h3 className="mt-5 text-lg font-semibold">
                  No matching questions found
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                  Try another search term or browse a different category.
                </p>

                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="mt-5 text-sm font-semibold text-[#D91222] hover:text-red-400"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Helpful links */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-14 sm:px-8 md:grid-cols-2 lg:px-12">
          <Link
            to="/how-it-works"
            className="group flex items-center justify-between gap-5 rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6 transition hover:border-[#D91222]/40"
          >
            <div>
              <p className="text-sm text-[#D91222]">Learn More</p>
              <h3 className="mt-2 text-lg font-semibold">
                How AvendCrest Works
              </h3>
              <p className="mt-2 text-sm text-[#ADAEB0]">
                Follow the process from registration to investment maturity.
              </p>
            </div>

            <ArrowRight
              size={22}
              className="shrink-0 text-[#ADAEB0] transition group-hover:translate-x-1 group-hover:text-[#D91222]"
            />
          </Link>

          <Link
            to="/security"
            className="group flex items-center justify-between gap-5 rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6 transition hover:border-[#D91222]/40"
          >
            <div>
              <p className="text-sm text-[#D91222]">Stay Informed</p>
              <h3 className="mt-2 text-lg font-semibold">
                Account Security
              </h3>
              <p className="mt-2 text-sm text-[#ADAEB0]">
                Learn about protecting your account and digital assets.
              </p>
            </div>

            <ArrowRight
              size={22}
              className="shrink-0 text-[#ADAEB0] transition group-hover:translate-x-1 group-hover:text-[#D91222]"
            />
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D91222]/10 text-[#D91222]">
            <MessageCircle size={27} />
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            Still have questions?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#ADAEB0] sm:text-base">
            If you need help with your account, a deposit, a withdrawal, or
            another platform feature, get in touch with our support team.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Contact Support
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default FAQs;
