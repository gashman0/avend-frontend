
export interface ProductLink {
  label: string;
  href: string;
}

export interface ProductsProps {
  backgroundSrc: string;
  eyebrow?: string;
  title?: string;
  products?: ProductLink[];
  exploreHref?: string;
  footerTitle?: string;
  className?: string;
}

const DEFAULT_PRODUCTS: ProductLink[] = [
  { label: "Investment Plans", href: "#investment-plans" },
  { label: "Portfolio Management", href: "/portfolio" },
  // { label: "Digital Assets", href: "#digital-assets" },
  // { label: "Wealth Planning", href: "#wealth-planning" },
  { label: "Financial Insights", href: "/insights" },
  { label: "Risk Disclosure", href: "/risk-disclosure" },
];

function GlobeSearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9M12 3c-2.5 2.5-3.5 5.5-3.5 9s1 6.5 3.5 9" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  );
}

export default function Products({
  backgroundSrc,
  eyebrow = "Explore AvendCrest",
  title = "Opportunities for Your Financial Journey",
  products = DEFAULT_PRODUCTS,
  exploreHref = "#investment-plans",
  footerTitle = "Your Financial Journey Starts Here.",
  className = "",
}: ProductsProps) {
  return (
    <section
      aria-labelledby="products-heading"
      className={`relative isolate w-full overflow-hidden bg-[#15181e] font-sans text-white antialiased ${className}`}
    >
      {/* Background imagery */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {backgroundSrc && (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-65"
            style={{ backgroundImage: `url(${backgroundSrc})` }}
          />
        )}

        {/* Dark overlays */}

        <div className="absolute inset-0 bg-gradient-to-b from-[#15181e] via-[#15181e]/35 to-[#15181e]" />

        <div className="absolute inset-0 bg-[#15181e]/20" />

        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#15181e] to-transparent" />

        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#15181e] to-transparent" />

        <div className="absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-[#15181e] to-transparent" />

        <div className="absolute inset-y-0 right-0 w-[12%] bg-gradient-to-l from-[#15181e] to-transparent" />

        {/* Ambient lighting */}

        <div className="absolute left-1/2 top-1/2 h-[350px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#244b7a]/15 blur-[130px]" />
      </div>

      <div className="mx-auto flex min-h-[650px] w-full max-w-[1500px] flex-col items-center px-5 pb-14 pt-16 text-center sm:min-h-[760px] sm:px-8 sm:pb-20 sm:pt-20 lg:min-h-[850px] lg:pb-20 lg:pt-24">

        {/* Header */}

        <div className="flex w-full flex-col items-center">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-sm">
            <GlobeSearchIcon className="h-5 w-5 text-[#3B82F6]" />
            {eyebrow}
          </p>

          <h2
            id="products-heading"
            className="mt-5 max-w-[850px] text-balance text-[30px] font-semibold leading-tight tracking-tight sm:text-[38px] lg:text-[46px]"
          >
            {title}
          </h2>

          <p className="mt-5 max-w-[650px] text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
            Explore the services and resources designed to support a more
            informed approach to your financial goals.
          </p>
        </div>

        {/* Product links */}

        <ul className="mt-9 flex max-w-[1050px] flex-wrap items-center justify-center gap-3 sm:mt-12 sm:gap-4">
          {products.map((product, index) => (
            <li key={product.label}>
              <a
                href={product.href}
                className="group inline-flex min-h-11 items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-medium text-white/85 transition-all duration-200 hover:border-[#3B82F6]/60 hover:bg-white/[0.09] hover:text-white sm:px-5 sm:text-sm"
              >
                <span className="text-[10px] text-[#3B82F6]">
                  0{index + 1}
                </span>

                {product.label}

                <ArrowRight />
              </a>
            </li>
          ))}
        </ul>

        {/* Explore CTA */}

        <a
          href={exploreHref}
          className="group mt-9 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#3B82F6]"
        >
          Explore Our Offerings
          <ArrowRight />
        </a>

        {/* Bottom heading */}

        {footerTitle && (
          <div className="mt-auto pt-32 sm:pt-40 lg:pt-48">
            <h3 className="max-w-[850px] text-balance text-[26px] font-semibold tracking-tight sm:text-4xl lg:text-[44px]">
              {footerTitle}
            </h3>

            <div className="mx-auto mt-6 h-[3px] w-16 bg-[#D91222]" />
          </div>
        )}
      </div>
    </section>
  );
}
