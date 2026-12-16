
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  me,
  dashboard,
  wallet,
  investmentPlans,
  userInvestments,
  userInvestmentDetails,
  userInvestmentROIHistory,
  userTransactions,
  depositWallets,
  submitDeposit,
  createInvestment,
  referralDashboard,
  submitWithdrawal,
} from ".";

import queryKeys from "../query-keys";

import type {
  MeResponse,
  DashboardSummaryResponse,
  GetWalletResponse,
  GetInvestmentPlansResponse,
  GetUserInvestmentsResponse,
  GetUserInvestmentDetailsResponse,
  GetUserInvestmentROIHistoryResponse,
  GetUserTransactionsResponse,
  GetDepositWalletsResponse,
  SubmitDepositPayload,
  SubmitDepositResponse,
  CreateInvestmentPayload,
  CreateInvestmentResponse, 
  ReferralDashboardResponse,
  SubmitWithdrawalPayload,
  SubmitWithdrawalResponse,
} from "./types";

export const useMe = () => {
  return useQuery<MeResponse>({
    queryKey: [queryKeys.users.getMe],
    queryFn: me,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useDashboard = () => {
  return useQuery<DashboardSummaryResponse>({
    queryKey: [queryKeys.users.getDashboard],
    queryFn: dashboard,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};


export const useWallet = () => {
  return useQuery<GetWalletResponse>({
    queryKey: [queryKeys.users.getWallet],
    queryFn: wallet,
    retry: false,
    staleTime: 0,
    refetchInterval: 5 * 60 * 1000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  });
};


export const useGetInvestmentPlans = () => {
  return useQuery<GetInvestmentPlansResponse>({
    queryKey: [queryKeys.users.getInvestmentPlans],
    queryFn: investmentPlans,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserInvestments = () => {
  return useQuery<GetUserInvestmentsResponse>({
    queryKey: [queryKeys.users.getUserInvestments],
    queryFn: userInvestments,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserInvestmentDetails = (
  investmentId: string
) => {
  return useQuery<GetUserInvestmentDetailsResponse>({
    queryKey: [
      queryKeys.users.getUserInvestmentDetails(investmentId),
    ],
    queryFn: () => userInvestmentDetails(investmentId),
    enabled: Boolean(investmentId),
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserInvestmentROIHistory = (
  investmentId: string,
  page = 1,
  limit = 10
) => {
  return useQuery<GetUserInvestmentROIHistoryResponse>({
    queryKey: queryKeys.users.getUserInvestmentROIHistory(
      investmentId,
      page,
      limit
    ),
    queryFn: () =>
      userInvestmentROIHistory(investmentId, page, limit),
    enabled: Boolean(investmentId),
    retry: false,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserTransactions = () => {
  return useQuery<GetUserTransactionsResponse>({
    queryKey: [queryKeys.users.getUserTransactions],
    queryFn: userTransactions,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useDepositWallets = () => {
  return useQuery<GetDepositWalletsResponse>({
    queryKey: [queryKeys.users.getDepositWallets],
    queryFn: depositWallets,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

// Submit deposit confirmation

export const useSubmitDeposit = () => {
  const queryClient = useQueryClient();

  return useMutation<SubmitDepositResponse, Error, SubmitDepositPayload>({
    mutationFn: submitDeposit,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserTransactions],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getWallet],
      });
    },
  });
};

// Create investment
export const useCreateInvestment = () => {
  const queryClient = useQueryClient();

  return useMutation<
    CreateInvestmentResponse,
    Error,
    CreateInvestmentPayload
  >({
    mutationFn: createInvestment,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserInvestments],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getWallet],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getDashboard],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserTransactions],
      });
    },
  });
};

export const useReferralDashboard = (
  page = 1,
  limit = 10
) => {
  return useQuery<ReferralDashboardResponse>({
    queryKey: [
      queryKeys.users.getReferralDashboard,
      page,
      limit,
    ],
    queryFn: () => referralDashboard(page, limit),
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useSubmitWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation<
    SubmitWithdrawalResponse,
    Error,
    SubmitWithdrawalPayload
  >({
    mutationFn: submitWithdrawal,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getWallet],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getDashboard],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserTransactions],
      });
    },
  });
};
