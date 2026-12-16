
import React from "react";

const securityAreas = [
  {
    number: "01",
    icon: "◈",
    title: "Account protection",
    description:
      "Your AvendCrest account provides access to your wallet and investment activity. Keep your login credentials private and use a strong, unique password to protect your account.",
  },
  {
    number: "02",
    icon: "₿",
    title: "Digital asset awareness",
    description:
      "Cryptocurrency transactions require care. Always verify the supported asset, network and destination address before sending funds.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Transaction awareness",
    description:
      "Review deposit and withdrawal details carefully before confirming a transaction. Keep your transaction references for future enquiries.",
  },
  {
    number: "04",
    icon: "▤",
    title: "Personal information",
    description:
      "Be mindful of the information you share online. Review AvendCrest's privacy policy to understand how your personal information is handled.",
  },
];

const userPractices = [
  {
    title: "Use a strong password",
    description:
      "Create a unique password that you do not reuse on other websites or services.",
  },
  {
    title: "Protect your login credentials",
    description:
      "Never share your password, account access or authentication codes with anyone.",
  },
  {
    title: "Verify deposit information",
    description:
      "Confirm the cryptocurrency and network before sending funds. Transactions sent to incorrect addresses or incompatible networks may be irreversible.",
  },
  {
    title: "Verify withdrawal details",
    description:
      "Check the destination wallet address and network carefully before submitting a withdrawal request.",
  },
  {
    title: "Watch out for impersonation",
    description:
      "Be cautious of messages, emails or social accounts pretending to represent AvendCrest, especially those requesting payments or account credentials.",
  },
  {
    title: "Secure your devices",
    description:
      "Keep your devices and browsers updated, use trusted networks and avoid signing in on unfamiliar or shared devices.",
  },
];

const transactionSteps = [
  {
    number: "01",
    title: "Review",
    description:
      "Check the asset, network, amount and destination details before initiating a transaction.",
  },
  {
    number: "02",
    title: "Confirm",
    description:
      "Carefully review the transaction information before submitting your deposit or withdrawal request.",
  },
  {
    number: "03",
    title: "Keep records",
    description:
      "Retain transaction references and relevant confirmation details in case you need assistance.",
  },
];

const Security: React.FC = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15181e] font-sans text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_35%,rgba(217,18,34,0.14),transparent_48%)]" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-36">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D91222] sm:text-sm">
              Security at AvendCrest
            </p>

            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your digital assets deserve{" "}
              <span className="text-[#D91222]">
                careful attention.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
              Managing cryptocurrency requires awareness, responsible
              account practices and careful transaction handling. Learn
              how to approach your AvendCrest account and digital assets
              with security in mind.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#security-practices"
                className="inline-flex items-center justify-center rounded-md bg-[#D91222] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
              >
                Explore Security Practices
                <span className="ml-3" aria-hidden="true">→</span>
              </a>

              <a
                href="/why-avendcrest"
                className="inline-flex items-center justify-center rounded-md border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
              >
                About AvendCrest
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Security overview */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              A responsible approach
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Security starts with informed decisions.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Cryptocurrency platforms involve digital assets, account
              access and blockchain transactions. Each requires careful
              handling.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              At AvendCrest, we want users to understand the importance
              of protecting their accounts, reviewing transaction details
              and being aware of the risks associated with digital assets.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1c2635] to-[#191f2a] p-7 sm:p-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#D91222]/10 blur-3xl" />

            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D91222]/20 bg-[#D91222]/10 text-3xl text-[#D91222]">
                ◈
              </div>

              <h3 className="mt-7 text-xl font-semibold text-white">
                Stay security-conscious
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                Protect your account access, verify every transaction
                and remain alert to suspicious activity.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
                {[
                  "Protect your account credentials",
                  "Verify cryptocurrency networks",
                  "Review transaction information",
                  "Keep your personal information private",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D91222]/10 text-xs text-[#D91222]">
                      ✓
                    </span>
                    <span className="text-sm text-[#ADAEB0]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security areas */}
      <section
        id="security-practices"
        className="border-y border-white/10 bg-[#0f1115] scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Important areas
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              What to keep in mind.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#ADAEB0] sm:text-base">
              Understanding the different parts of your account and
              transaction activity helps you make more informed decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {securityAreas.map((item) => (
              <article
                key={item.number}
                className="rounded-xl border border-white/10 bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D91222]/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#D91222]/10 text-2xl text-[#D91222]">
                    {item.icon}
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-white/25">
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
        </div>
      </section>

      {/* Transaction handling */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Transaction awareness
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Take care at every transaction step.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Cryptocurrency transactions are not always reversible.
              Sending funds to an incorrect wallet address or using an
              incompatible network can result in permanent loss.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#ADAEB0] sm:text-base">
              Take time to review the details of every transaction.
              Never rely solely on a wallet address or payment instruction
              received through an unverified message.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-[#1c2635] to-[#191f2a] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-white">
              Before completing a transaction
            </h3>

            <div className="mt-7 space-y-7">
              {transactionSteps.map((step) => (
                <div key={step.number} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D91222]/10 text-xs font-bold text-[#D91222]">
                    {step.number}
                  </span>

                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {step.title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-[#ADAEB0]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* User responsibilities */}
      <section className="border-y border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
              Your responsibility
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Simple habits that help protect your account.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#ADAEB0] sm:text-base">
              Your security practices matter. Make these habits part
              of your everyday cryptocurrency activity.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {userPractices.map((item, index) => (
              <article
                key={item.title}
                className="rounded-xl border border-white/10 bg-gradient-to-b from-[#1c2635] to-[#191f2a] p-6"
              >
                <span className="text-xs font-bold tracking-widest text-[#D91222]">
                  0{index + 1}
                </span>

                <h3 className="mt-4 text-base font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Suspicious activity */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="rounded-xl border border-[#D91222]/20 bg-gradient-to-br from-[#1c2635] to-[#191f2a] p-7 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D91222]">
                Stay alert
              </p>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Notice something suspicious?
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#ADAEB0]">
                If you notice unfamiliar account activity, suspicious
                messages or unexpected transaction instructions,
                stop and verify the situation through an official
                AvendCrest support channel. Never share your password
                or authentication credentials with someone claiming
                to be a support representative.
              </p>
            </div>

            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-md bg-[#D91222] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
            >
              Contact Support
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="border-t border-white/10 bg-[#0f1115]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold text-white">
                Your information matters.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#ADAEB0]">
                Understand how your personal information is collected,
                used and handled by reviewing the AvendCrest Privacy
                Policy.
              </p>
            </div>

            <a
              href="/privacy"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#D91222]"
            >
              Read Privacy Policy
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(217,18,34,0.14),transparent_60%)]" />

        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-28">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Make informed decisions with AvendCrest.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#ADAEB0] sm:text-base">
            Explore the platform, understand the risks of digital assets
            and take responsibility for protecting your account.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/signup"
              className="rounded-md bg-[#D91222] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
            >
              Create an Account
            </a>

            <a
              href="/why-avendcrest"
              className="rounded-md border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/5"
            >
              Explore AvendCrest
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Security;
