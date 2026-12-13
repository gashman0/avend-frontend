const routes = {
    auth: {
        signup: '/signup',
        login: '/login',
        logout: '/logout',
    },

    dashboard: {
        me: '/me',
        dashboard: '/dashboard',
        wallet: '/wallet',
        investmenstPlans: '/investment-plans',
        userInvestments: '/investments',
        userTransactions: '/transactions',

        depositWallets: '/deposit-wallets',
        submitDeposit: '/deposit/confirm',

        createInvestment: '/investments/create',
        referrals: '/referrals',
        withdrawals: '/withdrawals'
    }
}

export default routes;