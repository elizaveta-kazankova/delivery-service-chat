export const configuration = {
  language: {
    default: 'en'
  },
  auth: {
    unauthorizedRoutes: ['/login'],
    logoutRoute: '/auth/logout'
  },
  cookies: {
    keys: {
      isAuthenticated: 'is_authenticated',
      companyID: 'company_id',
      companyName: 'company_name',
      companyCurrencyID: 'company_currency_id',
      token: 'token'
    }
  },
  dateTimeFormat: {
    dateLong: 'd MMMM yyyy',
    dateShort: 'dd.MM.yyyy',
    timeLong: 'h:mm a',
    timeShort: 'H:mm',
    time24: 'HH:mm'
  },
  pusher: {
    activityTimeout: 60 * 1000
  }
};

export type DateTimeFormat = keyof typeof configuration.dateTimeFormat;