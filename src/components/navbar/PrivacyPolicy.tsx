
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  LockKeyhole,
  Database,
  Eye,
  UserRound,
  FileText,
  ArrowRight,
  Mail,
} from "lucide-react";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: [
      "Welcome to AvendCrest. We respect the importance of your privacy and are committed to handling personal information responsibly.",
      "This Privacy Policy explains how information may be collected, used, stored, and disclosed when you visit our website, create an account, or use our platform and services.",
      "By using AvendCrest, you acknowledge that you have read this policy. Where applicable, we will request your consent before processing information that requires it.",
    ],
  },
  {
    id: "information",
    title: "2. Information We May Collect",
    content: [
      "Depending on the features you use, the information processed by AvendCrest may include:",
    ],
    bullets: [
      "Account information: details such as your name, email address, and account credentials.",
      "Profile information: information you choose to provide when managing your account.",
      "Transaction information: deposit, withdrawal, wallet, and investment activity associated with your account.",
      "Technical information: information about your browser, device, IP address, and interactions with the platform, where collected.",
      "Support communications: information you provide when contacting our support team.",
    ],
  },
  {
    id: "usage",
    title: "3. How We May Use Information",
    content: [
      "Information may be used for purposes connected with operating and improving the AvendCrest platform, including:",
    ],
    bullets: [
      "Creating and managing user accounts.",
      "Providing access to platform features and investment services.",
      "Processing and recording deposits, withdrawals, and investment activity.",
      "Communicating important account, service, and security updates.",
      "Responding to enquiries and providing customer support.",
      "Maintaining platform functionality, preventing misuse, and investigating suspicious activity.",
      "Meeting applicable legal obligations where required.",
    ],
  },
  {
    id: "transactions",
    title: "4. Digital Asset and Transaction Information",
    content: [
      "AvendCrest supports digital asset-related account activity. When you use wallet, deposit, withdrawal, or investment features, information associated with those activities may be processed to provide the relevant services and maintain accurate account records.",
      "Digital asset transactions may involve public blockchain networks. Transactions recorded on public blockchains may be visible to others and are not necessarily controlled by AvendCrest.",
      "Users should take care not to disclose private keys, wallet recovery phrases, passwords, or authentication codes to anyone.",
    ],
  },
  {
    id: "sharing",
    title: "5. How Information May Be Shared",
    content: [
      "AvendCrest does not intend to make personal information publicly available. Information may be shared where necessary to operate the platform, provide requested services, protect users, or meet applicable legal obligations.",
    ],
    bullets: [
      "Service providers that support platform operations, hosting, communications, or other technical services.",
      "Relevant transaction or payment service providers where necessary to process supported activities.",
      "Authorities or other parties where disclosure is required by applicable law or a valid legal process.",
      "Other parties where you have provided the required permission.",
    ],
    footer:
      "The actual service providers, sharing arrangements, and applicable safeguards should be documented in this policy before publication.",
  },
  {
    id: "security",
    title: "6. Data Security",
    content: [
      "We recognize the importance of protecting account and personal information. AvendCrest aims to use appropriate safeguards to protect information against unauthorized access, loss, misuse, or disclosure.",
      "However, no website, digital system, or method of electronic transmission can be guaranteed to be completely secure.",
      "Users are responsible for protecting their login credentials and using secure devices and networks when accessing their accounts.",
    ],
  },
  {
    id: "retention",
    title: "7. Data Retention",
    content: [
      "Information should only be retained for as long as necessary for the purposes for which it was collected, including applicable operational, security, recordkeeping, and legal requirements.",
      "The specific retention periods applicable to different categories of information must be determined and documented by AvendCrest.",
    ],
  },
  {
    id: "rights",
    title: "8. Your Privacy Rights",
    content: [
      "Depending on your location and applicable privacy laws, you may have rights relating to your personal information. These may include:",
    ],
    bullets: [
      "Requesting access to personal information held about you.",
      "Requesting correction of inaccurate or incomplete information.",
      "Requesting deletion of information where applicable.",
      "Objecting to or requesting restrictions on certain processing activities.",
      "Withdrawing consent where processing is based on consent.",
      "Raising a privacy concern or complaint with the relevant authority.",
    ],
    footer:
      "Some requests may be subject to legal, security, or recordkeeping requirements. The applicable process for submitting privacy requests should be confirmed before publication.",
  },
  {
    id: "cookies",
    title: "9. Cookies and Similar Technologies",
    content: [
      "Websites may use cookies or similar technologies to support essential functionality, remember preferences, understand website usage, or improve the user experience.",
      "AvendCrest's actual use of cookies and similar technologies, including any analytics or advertising tools, should be described here once confirmed.",
    ],
  },
  {
    id: "third-party",
    title: "10. Third-Party Services and Links",
    content: [
      "The platform may contain links to third-party websites or services. Those services operate under their own privacy policies and practices.",
      "AvendCrest is not responsible for the privacy practices of independent third-party websites. We encourage users to review the privacy policies of any external service they access.",
    ],
  },
  {
    id: "children",
    title: "11. Children's Privacy",
    content: [
      "AvendCrest is not intended for individuals who are below the minimum age required to use the platform under applicable law.",
      "If we become aware that personal information has been collected from an individual who is not legally eligible to use the service, appropriate steps should be taken in accordance with applicable requirements.",
    ],
  },
  {
    id: "changes",
    title: "12. Changes to This Policy",
    content: [
      "This Privacy Policy may be updated from time to time to reflect changes in platform operations, services, or applicable requirements.",
      "When changes are made, the updated version will be published on this page with a revised effective date. Users should review this page periodically.",
    ],
  },
  {
    id: "contact",
    title: "13. Contact Us",
    content: [
      "If you have questions, concerns, or requests relating to this Privacy Policy or the handling of your personal information, please contact AvendCrest through the official contact channel listed below.",
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#15181E] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1115]">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#D91222]/10 blur-[120px]" />
        <div className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D91222]/30 bg-[#D91222]/10 px-4 py-2 text-sm text-red-300">
            <ShieldCheck size={17} />
            Privacy and Data Protection
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Your privacy matters to{" "}
            <span className="text-[#D91222]">AvendCrest.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#ADAEB0] sm:text-lg">
            Understand how information may be collected, used, and protected
            when you interact with our platform.
          </p>

          <p className="mt-8 text-sm text-[#ADAEB0]">
            Effective date: [Insert effective date]
          </p>
        </div>
      </section>

      {/* Privacy principles */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        {[
          {
            icon: LockKeyhole,
            title: "Account Protection",
            description:
              "Responsible handling of account-related information.",
          },
          {
            icon: Database,
            title: "Information Handling",
            description:
              "Clear explanations of how information may be used.",
          },
          {
            icon: Eye,
            title: "Transparency",
            description:
              "Visibility into our privacy practices and policies.",
          },
          {
            icon: UserRound,
            title: "User Rights",
            description:
              "Recognition of applicable privacy rights and choices.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#191f2a] to-[#1c2635] p-6"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D91222]/10 text-[#D91222]">
                <Icon size={23} />
              </div>
              <h3 className="font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Policy content */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[260px_1fr] lg:px-12">
        {/* Table of contents */}
        <aside className="h-fit rounded-2xl border border-white/10 bg-[#0f1115] p-6 lg:sticky lg:top-24">
          <h2 className="mb-5 flex items-center gap-2 font-semibold">
            <FileText size={18} className="text-[#D91222]" />
            Contents
          </h2>

          <nav className="space-y-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block text-sm text-[#ADAEB0] transition hover:text-[#D91222]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <div className="min-w-0 space-y-5">
          {sections.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#191f2a]/70 p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                {section.title}
              </h2>

              <div className="mt-5 space-y-4">
                {section.content.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-8 text-[#ADAEB0] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {"bullets" in section && section.bullets && (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((bullet, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm leading-7 text-[#ADAEB0] sm:text-base"
                    >
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D91222]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {"footer" in section && section.footer && (
                <p className="mt-5 rounded-xl border border-[#D91222]/20 bg-[#D91222]/5 p-4 text-sm leading-7 text-red-200/80">
                  {section.footer}
                </p>
              )}

              {section.id === "contact" && (
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D91222] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Contact AvendCrest
                  <ArrowRight size={17} />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-white/10 bg-[#0f1115]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <h2 className="text-2xl font-bold">
              Have a privacy-related question?
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#ADAEB0]">
              Our contact page is available for questions about your account
              and information.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-[#D91222] hover:text-[#D91222]"
          >
            <Mail size={17} />
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
