export interface MeResponse {
  name: string;
  email: string;
  phone: string;
  username: string;
  country: string;
}


export interface DashboardInvestment {
  _id: string;
  investmentId: string;

  plan: {
    _id: string | null;
    name: string;
  };

  asset: CryptoAsset;

  amount: number;
  amountUSD: number;
  priceUSD: number;

  roiRate: number;
  dailyRoi: number;
  expectedROI: number;
  roiEarned: number;
  roiPaid: number;
  remainingROI: number;

  durationDays: number;
  accruedDays: number;
  remainingDays: number;
  progress: number;

  startDate: string;
  maturityDate: string;
  lastAccrualDate?: string | null;

  principalReturned: boolean;
  status: "active" | "completed" | "cancelled";
}


export interface DashboardTransaction {
  _id: string;
  type: string;
  asset: string;
  amount: number;
  amountUSD: number;
  status: string;
  createdAt: string;
}


export interface DashboardSummaryResponse {
  _id: string;
  user: string;

  totalPortfolioValue: number;
  availableBalance: number;
  totalInvested: number;
  roiEarned: number;

  activeRoiAccrued: number;
  activeExpectedROI: number;
  remainingROI: number;

  activeInvestmentCount: number;
  activeInvestments: DashboardInvestment[];
  recentTransactions: DashboardTransaction[];

  createdAt: string;
  updatedAt: string;
}


export interface WalletAssetBalance {
  balance: number;
  valueUSD: number;
  priceUSD: number;
}

export interface WalletAssets {
  BTC: WalletAssetBalance;
  ETH: WalletAssetBalance;
  USDT: WalletAssetBalance;
  BNB: WalletAssetBalance;
  SOL: WalletAssetBalance;
}

export interface WalletResponse {
  _id: string;
  user: string;
  assets: WalletAssets;
  totalBalanceUSD: number;
  createdAt: string;
  updatedAt: string;
}

export interface WalletDeposit {
  _id: string;
  transactionId: string;
  asset: string;
  amount: number;
  amountUSD: number;
  status: string;
  createdAt: string;
}

export interface GetWalletResponse {
  wallet: WalletResponse;
  recentDeposits: WalletDeposit[];
}

export interface InvestmentPlan {
  _id: string;
  name: string;
  description: string;
  minInvestment: number;
  maxInvestment: number;
  dailyRoi: number;
  durationDays: number;
  features: string[];
  featured: boolean;
  status: "active" | "inactive";
  projectedRoi: number;
  createdAt: string;
  updatedAt: string;
}

export interface GetInvestmentPlansResponse {
  success: boolean;
  count: number;
  plans: InvestmentPlan[];
}

export interface UserInvestment {
  _id: string;
  id: string;
  plan: string;

  asset: CryptoAsset;

  // Investment amounts
  principal: number;
  amount: number;
  priceUSD: number;

  // ROI details
  roiRate: number;
  dailyRoi: number;
  expectedROI: number;
  roiEarned: number;
  remainingROI: number;
  roiPaid: number;
  roiPaidAmount: number;

  // Investment duration and progress
  duration: number;
  accruedDays: number;
  elapsedDays: number;
  remainingDays: number;
  progress: number;

  // Investment dates
  startDate: string;
  maturityDate: string;
  lastAccrualDate: string | null;
  completedAt: string | null;

  // Settlement information
  principalReturned: boolean;
  settlementPriceUSD: number | null;

  status: "Active" | "Matured" | "Cancelled";
  rawStatus: "active" | "completed" | "cancelled";
}

export interface UserInvestmentSummary {
  totalInvested: number;
  activePrincipal: number;
  totalRoiEarned: number;
  totalRoiPaid: number;
  activeRoiAccrued: number;
  activeInvestmentCount: number;
}

export interface GetUserInvestmentsResponse {
  success: boolean;
  summary: UserInvestmentSummary;
  investments: UserInvestment[];
}

export interface GetUserInvestmentDetailsResponse {
  success: boolean;
  investment: UserInvestment;
}

export interface ROIHistoryRecord {
  _id: string;
  accrualDay: number;
  amountUSD: number;
  cumulativeROI: number;
  periodStart: string;
  periodEnd: string;
  createdAt: string;
}

export interface ROIHistoryPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GetUserInvestmentROIHistoryResponse {
  success: boolean;

  investment: {
    investmentId: string;
    roiEarned: number;
    expectedROI: number;
    accruedDays: number;
  };

  history: ROIHistoryRecord[];
  pagination: ROIHistoryPagination;
}

export interface UserTransaction {
  id: string;
  type:
    | "Deposit"
    | "Investment"
    | "ROI Credit"
    | "Principal Return"
    | "Withdrawal"
    | "Referral Reward";
  asset: "BTC" | "ETH" | "USDT" | "BNB" | "SOL";
  amount: number;
  usdValue: number;
  date: string;
  status: "Completed" | "Pending" | "Failed" | "Rejected";
  description: string;
  txid?: string;
}

export interface GetUserTransactionsResponse {
  success: boolean;
  count: number;
  transactions: UserTransaction[];
}

export interface DepositWallet {
  _id: string;
  asset: "BTC" | "ETH" | "SOL" | "BNB" | "USDT";
  network: "bitcoin" | "ethereum" | "solana" | "bep20" | "trc20" | "erc20";
  address: string;
  label: string;
}

export interface GetDepositWalletsResponse {
  success: boolean;
  count: number;
  wallets: DepositWallet[];
}

export type CryptoAsset = "BTC" | "ETH" | "SOL" | "BNB" | "USDT";

export type DepositNetwork =
  | "bitcoin"
  | "ethereum"
  | "solana"
  | "bep20"
  | "trc20"
  | "erc20";

export type DepositStatus = "pending" | "approved" | "rejected";

// Data sent to the backend when submitting a deposit.
export interface SubmitDepositPayload {
  asset: CryptoAsset;
  network: DepositNetwork;
  amount: number;
  txHash: string;
  screenshot: File;
}

// Deposit returned by the backend after submission.
export interface SubmittedDeposit {
  depositId: string;
  asset: CryptoAsset;
  network: DepositNetwork;
  walletAddress: string;
  amount: number;
  priceUSD: number;
  amountUSD: number;
  txHash: string;
  screenshotUrl: string;
  status: DepositStatus;
  createdAt: string;
}

// API response after successfully submitting a deposit.
export interface SubmitDepositResponse {
  success: boolean;
  message: string;
  deposit: SubmittedDeposit;
}

export interface CreateInvestmentPayload {
  planId: string;
  amount: number;
  asset: "BTC" | "ETH" | "USDT" | "BNB" | "SOL";
}

export interface CreatedInvestment {
  id: string;
  investmentId: string;
  plan: string;
  asset: string;
  amount: number;
  priceUSD: number;
  amountUSD: number;
  roiRate: number;
  dailyRoi: number;
  projectedRoi: number;
  durationDays: number;
  startDate: string;
  maturityDate: string;
  status: string;
}

export interface CreateInvestmentResponse {
  success: boolean;
  message: string;
  investment: CreatedInvestment;
  availableBalance: number;
}

export interface ReferralUser {
  id: string;
  name: string;
  username: string;
  email: string;
}

export interface ReferralReward {
  amount: number | null;
  asset: "USDT";
  amountUSD: number | null;
}

export interface ReferralHistoryItem {
  id: string;
  referredUser: ReferralUser | null;
  referralCode: string;
  status: "pending" | "rewarded";
  reward: ReferralReward;
  joinedAt: string;
  rewardedAt: string | null;
}

export interface ReferralStatistics {
  totalReferrals: number;
  pendingReferrals: number;
  successfulReferrals: number;
  totalRewardsUSDT: number;
  totalRewardsUSD: number;
}

export interface ReferralPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ReferralDashboardResponse {
  success: boolean;
  message: string;

  referral: {
    code: string | null;
    link: string | null;
  };

  statistics: ReferralStatistics;

  history: ReferralHistoryItem[];

  pagination: ReferralPagination;
}

export type WithdrawalNetwork =
  | "bitcoin"
  | "ethereum"
  | "solana"
  | "bep20"
  | "trc20"
  | "erc20";

export type WithdrawalStatus =
  | "pending"
  | "processing"
  | "completed"
  | "rejected"
  | "failed";

export interface SubmitWithdrawalPayload {
  asset: CryptoAsset;
  network: WithdrawalNetwork;
  amount: number;
  destinationAddress: string;
}

export interface SubmittedWithdrawal {
  withdrawalId: string;
  asset: CryptoAsset;
  network: WithdrawalNetwork;
  destinationAddress: string;
  amount: number;
  feeAmount: number;
  netAmount: number;
  priceUSD: number;
  amountUSD: number;
  feeAmountUSD: number;
  netAmountUSD: number;
  status: WithdrawalStatus;
  createdAt: string;
}

export interface SubmitWithdrawalResponse {
  success: boolean;
  message: string;
  withdrawal: SubmittedWithdrawal;
  wallet?: {
    asset: CryptoAsset;
    assetBalance: number;
    assetValueUSD: number;
    totalBalanceUSD: number;
  };
  fetchedAt?: string;
}
