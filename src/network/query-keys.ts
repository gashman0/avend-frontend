const queryKeys = {
    users: {
        getUsers: ['users', 'getUsers'] as const,
        getMe: ['me', 'getMe'] as const,
        getDashboard: ['dashboard', 'getDashboard'] as const,
        getWallet: ['wallet', 'getWallet'] as const,
        getInvestmentPlans: ['investmentPlans', 'getInvestMentPlans'] as const,
        getUserInvestmentDetails: (investmentId: string) => ['userInvestments', 'getUserInvestmentDetails', investmentId] as const,
        getUserInvestmentROIHistory: (investmentId: string, page: number, limit: number) =>["userInvestments", "getUserInvestmentROIHistory", investmentId, page, limit, ] as const,

        getUserInvestments: ['userInvestments', 'getUserInvestments'] as const,
        getUserTransactions: ['userTransactions', 'getUserTransactions'] as const,

        getDepositWallets: ['depositWallets', 'getDepositWallets'] as const,
        getReferralDashboard: ['referraldashboard', 'getReferralDashboard'] as const,
    },
}

export default queryKeys;