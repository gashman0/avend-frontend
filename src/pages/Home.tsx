
import { useNavigate, Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useMe } from "../network/me/queries";

import NavBar from "../components/sections/Navbar";
import Hero from "../components/sections/Hero";
import HeroBackdrop from "../components/sections/HeroBackDrop";
import Awards from "../components/sections/Awards";
import Products from "../components/sections/Products";
import RateCards from "../components/sections/RateCards";
import PricingPlans from "../components/sections/PricingPlans";
import AiIntegration from "../components/sections/AiIntegration";
import FinancialStrength from "../components/sections/FinancialStrength";
import GetStarted from "../components/sections/GetStarted";
import Disclosures from "../components/sections/Disclosures";
import LegalNotice from "../components/sections/LegalNotice";
import Footer from "../components/sections/Footer";
import ScrollToHash from "../components/config/ScrollToHash";

const Home = () => {
  const navigate = useNavigate();
  const { data: me, isPending } = useMe();

  // Redirect authenticated users to the dashboard.
  if (me) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-[#15181E]">
      <ScrollToHash />

      <NavBar
        onLogin={() => navigate("/login")}
        onOpenAccount={() => navigate("/signup")}
      />

      {/* Non-blocking authentication status */}
      {isPending && (
        <div
          role="status"
          className="flex items-center justify-center gap-3 border-b border-white/5 bg-[#191f2a] px-4 py-3"
        >
          <Loader2 className="h-4 w-4 animate-spin text-[#D91222]" />

          <span className="text-sm text-[#ADAEB0]">
            Checking your account session...
          </span>
        </div>
      )}

      <Hero />

      <HeroBackdrop>
        <img
          src="/hero-ibkr-home-xl.png"
          alt=""
          className="h-auto w-full max-w-[1000px]"
        />
      </HeroBackdrop>

      <Awards />

      <Products
        backgroundSrc="bg-global-markets-xl.jpg"
        exploreHref=""
      />

      <RateCards />

      <PricingPlans />

      {/* <Platforms imageSrc="professional-trading-tools-xl.png" /> */}

      <AiIntegration />

      <FinancialStrength />

      <GetStarted backgroundSrc="bg-page-cta-xl.jpg" />

      <Disclosures />

      <LegalNotice />

      <Footer />
    </div>
  );
};

export default Home;
