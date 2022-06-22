import type { Options } from '@nuxtjs/vuetify/dist/options';

export const vuetify: Options = {
  treeShake: true,
  customVariables: ['~/assets/scss/variables.scss'],
  optionsPath: '~/config/vuetify.options.ts',
};
