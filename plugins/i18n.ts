import { Context } from '@nuxt/types/app';

export default function ({ app, $vuetify, $dayjs }: Context) {
  $dayjs.locale(app.i18n.locale || 'ja');
  app.i18n.onLanguageSwitched = (_, locale) => {
    $dayjs.locale(locale || 'ja');
    $vuetify.lang.current = locale || 'ja';
  };
}
