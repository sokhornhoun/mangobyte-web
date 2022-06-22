import { Context } from '@nuxt/types';
import en from '~/langs/en/vuetify';
import ja from '~/langs/ja/vuetify';

export default ({ app }: Context) => {
  const i18n = app.i18n || {};
  return {
    theme: {
      dark: false,
      options: { customProperties: true },
      themes: {
        light: {
          primary: '#1976d2',
          accent: '#4a4a4a',
          secondary: '#e91e63',
        },
      },
    },
    lang: {
      locales: { en, ja },
      current: i18n.locale || 'ja',
      t: (key: string, ...params: any[]) => app.i18n.t(key, params),
    },
  };
};
