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
    }
}

export default routes;