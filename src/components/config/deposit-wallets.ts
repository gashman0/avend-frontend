
export type DepositNetwork = {
  id: string;
  name: string;
  walletAddress: string;
};

export const depositWallets: Record<string, DepositNetwork[]> = {
  btc: [
    {
      id: "bitcoin",
      name: "Bitcoin Network",
      walletAddress: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    },
  ],
  eth: [
    {
      id: "ethereum",
      name: "Ethereum (ERC20)",
      walletAddress: "0xab5801a7d398351b8be11c439e05c5b3259aec9b",
    },
  ],
  sol: [
    {
      id: "solana",
      name: "Solana Network",
      walletAddress: "",
    },
  ],
  bnb: [
    {
      id: "bep20",
      name: "BNB Smart Chain (BEP20)",
      walletAddress: "",
    },
  ],
  usdt: [
    {
      id: "trc20",
      name: "Tron (TRC20)",
      walletAddress: "",
    },
    {
      id: "erc20",
      name: "Ethereum (ERC20)",
      walletAddress: "",
    },
    {
      id: "bep20",
      name: "BNB Smart Chain (BEP20)",
      walletAddress: "",
    },
  ],
};
