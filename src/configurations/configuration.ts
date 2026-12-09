export const configuration = {
  language: {
    default: 'en',
    available: ['en']
  },
  auth: {
    unauthorizedRoutes: ['/login'],
    logoutRoute: '/auth/logout'
  },
  verificationCodeResendTimeout: 30000,
  api: {
    fileUpload: {
      fileSizeLimitMb: 5,
      allowedFileExtensions: ['.jpg', '.jpeg', '.bmp', '.png']
    }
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
  availableCountries: [
    'AE',
    'AT',
    'AU',
    'BE',
    'BG',
    'BR',
    'CA',
    'CH',
    'CY',
    'CZ',
    'DE',
    'DK',
    'EE',
    'ES',
    'FI',
    'FR',
    'GB',
    'GR',
    'HK',
    'HR',
    'HU',
    'IE',
    'IN',
    'IT',
    'JP',
    'LT',
    'LU',
    'LV',
    'MT',
    'MX',
    'MY',
    'NL',
    'NO',
    'NZ',
    'PL',
    'PT',
    'RO',
    'SE',
    'SG',
    'SI',
    'SK',
    'US'
  ],
  pusher: {
    activityTimeout: 60 * 1000
  },
  google: {
    maps: {
      apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      placesAutocomplete: {
        language: 'en',
        region: 'eu'
      }
    }
  }
};

export type DateTimeFormat = keyof typeof configuration.dateTimeFormat;
