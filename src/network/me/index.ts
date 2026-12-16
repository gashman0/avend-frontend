
import api from "../../api/axios";
import routes from "../routes";
import type{ CreateInvestmentPayload, SubmitWithdrawalPayload } from "./types";

export const me = async () => {
  const response = await api.get(routes.dashboard.me);
  return response.data;
};

export const dashboard = async () => {
  const response = await api.get(routes.dashboard.dashboard);
  return response.data;
};

export const wallet = async () => {
  const response = await api.get(routes.dashboard.wallet);
  return response.data;
};

export const investmentPlans = async () => {
  const response = await api.get(routes.dashboard.investmenstPlans);
  return response.data;
};

export const userInvestments = async () => {
  const response = await api.get(routes.dashboard.userInvestments);
  return response.data;
};

export const userInvestmentDetails = async (
  investmentId: string
) => {
  const response = await api.get(
    routes.dashboard.userInvestmentDetails(investmentId)
  );

  return response.data;
};

export const userInvestmentROIHistory = async (
  investmentId: string,
  page = 1,
  limit = 10
) => {
  const response = await api.get(
    routes.dashboard.userInvestmentROIHistory(investmentId),
    {
      params: { page, limit },
    }
  );

  return response.data;
};

export const userTransactions = async () => {
  const response = await api.get(routes.dashboard.userTransactions);
  return response.data;
};

export const depositWallets = async () => {
  const response = await api.get(routes.dashboard.depositWallets);
  return response.data;
};

// Submit deposit confirmation
export const submitDeposit = async (payload: import("./types").SubmitDepositPayload) => {
  const formData = new FormData();

  formData.append("asset", payload.asset);
  formData.append("network", payload.network);
  formData.append("amount", String(payload.amount));
  formData.append("txHash", payload.txHash);
  formData.append("screenshot", payload.screenshot);

  const response = await api.post(
    routes.dashboard.submitDeposit,
    formData
  );

  return response.data;
};

// Create investmen
export const createInvestment = async (
  payload: CreateInvestmentPayload
) => {
  const response = await api.post(
    routes.dashboard.createInvestment,
    payload
  );

  return response.data;
};

export const referralDashboard = async (page = 1, limit = 10) => {
  const response = await api.get(routes.dashboard.referrals, {
    params: { page, limit },
  });

  return response.data;
};

export const submitWithdrawal = async (
  payload: SubmitWithdrawalPayload
) => {
  const response = await api.post(
    routes.dashboard.withdrawals,
    payload
  );

  return response.data;
};
