const path = require('path');

const resources = {
  en: {
    common: require('./public/i18n/en/common.json'),
    'components:layout:account': require('./public/i18n/en/components/layout/account.json'),
    'components:pages:messages:order-item': require('./public/i18n/en/components/pages/messages/order-item.json'),
    'components:pages:messages:item-container': require('./public/i18n/en/components/pages/messages/item-container.json'),
    'pages:messages': require('./public/i18n/en/pages/messages.json')
  }
};

module.exports = {
  i18n: {
    resources,
    defaultLocale: 'en',
    locales: ['en'],
    localePath: path.resolve('public/i18n'),
    debug: false,
    defaultNS: 'common'
  }
};