import { useEffect, useState } from "react";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import LoggedInLayout from "./LoggedInLayout";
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

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" index element={<Home />} errorElement={""}/>
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      <Route element={<LoggedInLayout />} errorElement={""}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/wallet" element={<Wallet />} />
        <Route path="/dashboard/wallet/deposit" element={<Deposit />} />
        <Route path="/dashboard/wallet/deposit/:asset" element={<DepositDetails />} />
        <Route path="/dashboard/wallet/deposit/confirmation" element={<DepositConfirmation />} />
        <Route path="/dashboard/plans" element={<InvestmentPlans /> } />
        <Route path="/dashboard/investments/details" element={<InvestmentPlanDetails /> } />
        <Route path="/dashboard/investments/amount" element={<InvestmentAmount /> } />
        <Route path="/dashboard/investments/review" element={<InvestmentReview /> } />
        <Route path="/dashboard/investments" element={<Investments /> } />
        <Route
          path="/dashboard/investments/:investmentId"
          element={<InvestmentDetails />}
        />

        <Route path="/dashboard/transactions" element={<Transactions /> } />
        <Route path="/dashboard/referrals" element={<Referrals /> } />

        <Route path="/dashboard/wallet/withdraw" element={<Withdrawal /> } />
      </Route>
    </>
  ),
);

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App