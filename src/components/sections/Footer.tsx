
import React from "react";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  companyName?: string;
  description?: string;
  groups?: FooterGroup[];
  logoSrc?: string;
  className?: string;
}

const defaultGroups: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Investment Plans", href: "/#investment-plans" },
      { label: "Portfolio Management", href: "/portfolio" },
      // { label: "Digital Assets", href: "/digital-assets" },
      { label: "Financial Insights", href: "/insights" },
    ],
  },
  {
    title: "Platform",
    links: [
      // { label: "Dashboard", href: "/dashboard" },
      { label: "Get Started", href: "/signup" },
      { label: "Sign In", href: "/login" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Risk Disclosure", href: "/risk-disclosure" },
    ],
  },
];

const Footer: React.FC<FooterProps> = ({
  companyName = "AvendCrest",
  description = "A modern platform for exploring investment opportunities and managing your financial journey with clarity.",
  groups = defaultGroups,
  logoSrc = "/Avend Creast 8.svg",
  className = "",
}) => {
  return (
    <footer
      className={`w-full border-t border-white/10 bg-[#0f1115] px-5 pb-8 pt-14 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_2fr] lg:gap-16">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="/"
              aria-label={`${companyName} home`}
              className="inline-flex items-center"
            >
              <img
                src={logoSrc}
                alt={`${companyName} logo`}
                className="h-10 w-auto object-contain"
              />
            </a>

            <p className="mt-5 text-sm leading-7 text-[#ADAEB0]">
              {description}
            </p>

            <a
              href="/register"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#D91222] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b90f1d]"
            >
              Get Started
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Navigation groups */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-5 text-sm font-semibold text-white">
                  {group.title}
                </h3>

                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}`}>
                      <a
                        href={link.href}
                        className="text-sm text-[#ADAEB0] transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-14 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-6 text-[#777b83]">
              © {new Date().getFullYear()} {companyName}. All rights reserved.
            </p>

            <a
              href="/"
              className="text-xs text-[#ADAEB0] transition-colors hover:text-white"
            >
              Back to top ↑
            </a>
          </div>

          <p className="mt-5 max-w-4xl text-xs leading-6 text-[#777b83]">
            Investment products and services involve risk. Investment values
            can fluctuate, and returns are not guaranteed. Please review the
            applicable product terms and risk disclosures before making
            investment decisions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
