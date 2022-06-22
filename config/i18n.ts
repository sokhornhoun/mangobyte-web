export const i18n = {
  locales: [
    {
      code: 'ja',
      iso: 'ja-JP',
      file: 'ja/index.ts',
      name: '日本',
    },
    {
      code: 'en',
      iso: 'en-US',
      file: 'en/index.ts',
      name: 'English',
    },
  ],
  defaultLocale: process.env.LOCALE || 'ja',
  lazy: true,
  langDir: 'langs/',
  vueI18n: {
    fallbackLocale: 'ja',
    messages: {},
  },
  detectBrowserLanguage: {
    useCookie: true,
    alwaysRedirect: true,
  },
  vueI18nLoader: true,
  nuxtI18n: {
    messages: [],
  },
  vuex: {
    moduleName: 'i18n',
    syncLocale: true,
    syncMessages: true,
    syncRouteParams: true,
  },
  strategy: 'no_prefix',
};
