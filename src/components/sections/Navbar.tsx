
import { useEffect, useId, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavChild[];
}

export interface NavBarProps {
  items?: NavItem[];
  onLogin?: () => void;
  onOpenAccount?: () => void;
  onLanguageClick?: () => void;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/* Navigation data                                                            */
/* -------------------------------------------------------------------------- */

const DEFAULT_ITEMS: NavItem[] = [
  {
    label: "Why AvendCrest",
    children: [
      { label: "Overview", href: "/why-avendcrest" },
      { label: "Our Advantage", href: "/advantages" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    label: "Invest",
    children: [
      { label: "Investment Plans", href: "#investment-plans" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Markets", href: "/markets" },
    ],
  },
  // {
  //   label: "Products",
  //   children: [
  //     { label: "Investment Opportunities", href: "#products" },
  //     { label: "Portfolio Management", href: "#portfolio" },
  //   ],
  // },
  {
    label: "Resources",
    children: [
      // { label: "Help Center", href: "#help" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    label: "About Us",
    children: [
      { label: "Our Company", href: "/about" },
      // { label: "Our Mission", href: "#mission" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Icons                                                                      */
/* -------------------------------------------------------------------------- */

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`h-3 w-3 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 4.25 6 8l4-3.75" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    >
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Logo                                                                       */
/* -------------------------------------------------------------------------- */

function Logo() {
  return (
    <a
      href="/"
      aria-label="AvendCrest home"
      className="group inline-flex shrink-0 items-center gap-2"
    >
      <img
        src="/Avend Creast 8.svg"
        alt=""
        className="h-9 w-9 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10"
      />

      <span className="text-[22px] font-normal tracking-[-1.2px] text-[#14243A] sm:text-[26px]">
        <span className="font-bold">Avend</span>
        <span className="font-normal">Crest</span>
      </span>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/* Desktop navigation item                                                    */
/* -------------------------------------------------------------------------- */

function DesktopItem({
  item,
  open,
  onOpen,
  onClose,
  onNavigate,
}: {
  item: NavItem;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onNavigate: () => void;
}) {
  const menuId = useId();
  const hasChildren = !!item.children?.length;

  const linkClass =
    "inline-flex items-center gap-2 whitespace-nowrap py-5 text-[14px] font-medium text-[#475467] transition-colors hover:text-[#174B83] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174B83]";

  if (!hasChildren) {
    return (
      <li>
        <a
          href={item.href ?? "#"}
          onClick={onNavigate}
          className={linkClass}
        >
          {item.label}
        </a>
      </li>
    );
  }

  return (
    <li
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className={linkClass}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => (open ? onClose() : onOpen())}
        onFocus={onOpen}
      >
        {item.label}

        <Chevron open={open} />
      </button>

      <div
        id={menuId}
        className={`absolute left-1/2 top-full z-50 w-[240px] -translate-x-1/2 pt-2 transition-all duration-200 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="overflow-hidden rounded-xl border border-[#E7EBF0] bg-white p-2 shadow-[0_15px_45px_rgba(15,35,60,0.12)]">
          {item.children!.map((child) => (
            <li key={child.label}>
              <a
                href={child.href}
                onClick={onNavigate}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm text-[#475467] transition-colors hover:bg-[#F1F5F9] hover:text-[#174B83] focus-visible:bg-[#F1F5F9] focus-visible:outline-none"
              >
                {child.label}
                <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Navbar                                                                */
/* -------------------------------------------------------------------------- */

export default function NavBar({
  items = DEFAULT_ITEMS,
  onLogin,
  onOpenAccount,
  onLanguageClick,
  className = "",
}: NavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktop, setOpenDesktop] = useState<string | null>(null);
  const [openMobile, setOpenMobile] = useState<string | null>(null);

  const navRef = useRef<HTMLElement>(null);
  const drawerId = useId();
  const mobilePanelId = useId();

  /* Close menus when clicking outside or pressing Escape */

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDesktop(null);
        setOpenMobile(null);
        setMobileOpen(false);
      }
    };

    const onClick = (event: MouseEvent) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target as Node)
      ) {
        setOpenDesktop(null);
        setOpenMobile(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  /* Prevent background scrolling when mobile navigation is open */

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const closeMenus = () => {
    setOpenDesktop(null);
    setOpenMobile(null);
    setMobileOpen(false);
  };

  /* Buttons */

  const loginBtn =
    "inline-flex h-11 items-center justify-center rounded-md border border-[#D91222] px-5 text-sm font-semibold text-[#D91222] transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91222] cursor-pointer";

  const openBtn =
    "inline-flex h-11 items-center justify-center rounded-md bg-[#D91222] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B83] cursor-pointer";

  /* Render */

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#E9EDF2] bg-white/95 font-sans text-[#14243A] antialiased backdrop-blur-xl ${className}`}
    >
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10"
      >
        {/* Main navigation row */}

        <div className="flex min-h-[76px] items-center justify-between gap-4 lg:min-h-[88px]">
          <Logo />

          {/* Desktop navigation */}

          <div className="hidden items-center gap-6 xl:flex">
            <ul className="flex items-center gap-x-5 2xl:gap-x-8">
              {items.map((item) => (
                <DesktopItem
                  key={item.label}
                  item={item}
                  open={openDesktop === item.label}
                  onOpen={() => setOpenDesktop(item.label)}
                  onClose={() =>
                    setOpenDesktop((current) =>
                      current === item.label ? null : current
                    )
                  }
                  onNavigate={closeMenus}
                />
              ))}
            </ul>

            <div className="flex items-center gap-3 border-l border-[#E5E9EF] pl-6">
              <button
                type="button"
                onClick={onLogin}
                className={loginBtn}
              >
                Log In
              </button>

              <button
                type="button"
                onClick={onOpenAccount}
                className={openBtn}
              >
                Get Started
                <span className="ml-2">
                  <ArrowUpRight />
                </span>
              </button>
            </div>
          </div>

          {/* Mobile / tablet controls */}

          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={onOpenAccount}
              className={`${openBtn} !h-10 !px-3 text-xs sm:!px-5 sm:!text-sm`}
            >
              Get Started
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls={drawerId}
              onClick={() => {
                setMobileOpen((previous) => !previous);
                setOpenMobile(null);
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#14243A] transition-colors hover:bg-[#F1F5F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#174B83]"
            >
              <MenuIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}

        <div
          id={drawerId}
          className={`xl:hidden ${
            mobileOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
          } absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[#E9EDF2] bg-white shadow-[0_20px_35px_rgba(15,35,60,0.12)] transition-opacity duration-200`}
        >
          <ul className="px-5 py-3 sm:px-8">
            {items.map((item, index) => {
              const isOpen = openMobile === item.label;
              const panelId = `${mobilePanelId}-${index}`;

              return (
                <li
                  key={item.label}
                  className="border-b border-[#EDF0F4] last:border-b-0"
                >
                  {item.children?.length ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenMobile(isOpen ? null : item.label)
                        }
                        className="flex w-full items-center justify-between py-4 text-left text-[15px] font-semibold text-[#26364A] transition-colors hover:text-[#174B83]"
                      >
                        {item.label}

                        <Chevron open={isOpen} />
                      </button>

                      <ul
                        id={panelId}
                        className={`${
                          isOpen ? "block" : "hidden"
                        } space-y-1 pb-4 pl-3`}
                      >
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              onClick={closeMenus}
                              className="block rounded-md px-3 py-3 text-sm text-[#667085] transition-colors hover:bg-[#F1F5F9] hover:text-[#174B83]"
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <a
                      href={item.href ?? "#"}
                      onClick={closeMenus}
                      className="block py-4 text-[15px] font-semibold text-[#26364A]"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile bottom actions */}

          <div className="flex gap-3 border-t border-[#E9EDF2] bg-[#F8FAFC] px-5 py-5 sm:px-8">
            <button
              type="button"
              onClick={() => {
                closeMenus();
                onLogin?.();
              }}
              className={`${loginBtn} flex-1`}
            >
              Log In
            </button>

            <button
              type="button"
              onClick={() => {
                closeMenus();
                onLanguageClick?.();
              }}
              className="inline-flex h-11 w-12 shrink-0 items-center justify-center rounded-md border border-[#DCE3EB] text-sm font-semibold text-[#174B83] hover:bg-white"
              aria-label="Change language"
            >
              EN
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
