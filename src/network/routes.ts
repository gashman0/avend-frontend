const routes = {
    auth: {
        signup: '/signup',
        login: '/login',
        logout: '/logout',
        forgotPassword: '/forgot-password',
        resetPassword: (token: string) => `/reset-password/${encodeURIComponent(token)}`,
    },

    dashboard: {
        me: '/me',
        dashboard: '/dashboard',
        wallet: '/wallet',
        investmenstPlans: '/investment-plans',
        userInvestments: '/investments',
        userInvestmentDetails: (investmentId: string) => `/investments/${encodeURIComponent(investmentId)}`,
        userInvestmentROIHistory: (investmentId: string) =>`/investments/${encodeURIComponent(investmentId)}/roi-history`,

        userTransactions: '/transactions',

        depositWallets: '/deposit-wallets',
        submitDeposit: '/deposit/confirm',

        createInvestment: '/investments/create',
        referrals: '/referrals',
        withdrawals: '/withdrawals'
    }
}

export default routes;