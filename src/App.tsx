
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  ScrollRestoration,
  Outlet,
} from "react-router-dom";

import LoggedInLayout from "./LoggedInLayout";
import ErrorPage from "./components/dashboard/ErrorPage";
import GlobalErrorBoundary from "./components/dashboard/GlobalErrorBoundary";

import Overview from "./components/navbar/Overview";
import Advantages from "./components/navbar/Advantages";
import Security from "./components/navbar/Security";
import Contact from "./components/navbar/Contact";
import PrivacyPolicy from "./components/navbar/PrivacyPolicy";
import Company from "./components/navbar/Company";
import HowItWorks from "./components/navbar/HowItWorks";
import FAQs from "./components/navbar/FAQs";
import Markets from "./components/navbar/Market";
import TermsOfService from "./components/navbar/TermsOfServicer";
import RiskDisclosure from "./components/navbar/RiskDisclosure";
import PortfolioManagement from "./components/navbar/PortfolioManagement";
import FinancialInsights from "./components/navbar/FinancialInsights";
import ScrollToTop from "./components/dashboard/ScrollToTop";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Dashboard from "./pages/Dashboard/Dashboard";
import Wallet from "./pages/Dashboard/Wallet";
import InvestmentPlans from "./pages/Dashboard/InvestmentPlans";
import InvestmentPlanDetails from "./pages/Dashboard/InvestmentPlanDetails";
import InvestmentAmount from "./pages/Dashboard/InvestmentAmount";
import InvestmentReview from "./pages/Dashboard/InvestmentReview";
import Investments from "./pages/Dashboard/Investments";
import InvestmentDetails from "./pages/Dashboard/InvestmentDetails";
import Transactions from "./pages/Dashboard/Transactions";
import Referrals from "./pages/Dashboard/Referrals";
import Deposit from "./pages/Dashboard/Deposit";
import DepositDetails from "./pages/Dashboard/DepositDetails";
import DepositConfirmation from "./pages/Dashboard/DepositConfirmation";
import Withdrawal from "./pages/Dashboard/Withdrawal";


const RootLayout = () => {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
};

const router = createBrowserRouter(
  createRoutesFromElements(
    // <Route errorElement={<ErrorPage />}>
    <Route element={<RootLayout />} errorElement={<ErrorPage />}>
      
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      {/* Navbar pages */}
      <Route path="/why-avendcrest" element={<Overview />} />
      <Route path="/advantages" element={<Advantages />} />
      <Route path="/security" element={<Security />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/about" element={<Company />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/faqs" element={<FAQs />} />
      <Route path="/markets" element={<Markets />} />
      <Route path="/terms" element={<TermsOfService />} />
      <Route path="/risk-disclosure" element={<RiskDisclosure />} />
      <Route path="/portfolio" element={<PortfolioManagement />} />
      <Route path="/insights" element={<FinancialInsights />} />

      {/* Protected dashboard routes */}
      <Route element={<LoggedInLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/dashboard/wallet" element={<Wallet />} />
        <Route path="/dashboard/wallet/deposit" element={<Deposit />} />
        <Route
          path="/dashboard/wallet/deposit/:asset"
          element={<DepositDetails />}
        />
        <Route
          path="/dashboard/wallet/deposit/confirmation"
          element={<DepositConfirmation />}
        />

        <Route path="/dashboard/plans" element={<InvestmentPlans />} />

        <Route
          path="/dashboard/investments/details"
          element={<InvestmentPlanDetails />}
        />
        <Route
          path="/dashboard/investments/amount"
          element={<InvestmentAmount />}
        />
        <Route
          path="/dashboard/investments/review"
          element={<InvestmentReview />}
        />
        <Route path="/dashboard/investments" element={<Investments />} />
        <Route
          path="/dashboard/investments/:investmentId"
          element={<InvestmentDetails />}
        />

        <Route path="/dashboard/transactions" element={<Transactions />} />
        <Route path="/dashboard/referrals" element={<Referrals />} />

        <Route
          path="/dashboard/wallet/withdraw"
          element={<Withdrawal />}
        />
      </Route>

      {/* Catch unknown URLs */}
      <Route path="*" element={<ErrorPage type="not-found" />} />

    </Route>
  )
);

const App = () => {
  return (
    <GlobalErrorBoundary>
      <RouterProvider router={router} />
    </GlobalErrorBoundary>
  );
};

export default App;
