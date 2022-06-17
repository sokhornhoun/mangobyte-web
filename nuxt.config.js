import { eslint, typescript } from './config';

export default {
  server: {
    host: process.env.HOST || 'localhost',
    port: process.env.PORT || 3000,
  },
  head: {
    titleTemplate: 'Parade',
    htmlAttrs: {
      lang: 'en',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' },
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  },

  css: ['~/assets/scss/style.scss'],

  loading: {
    color: 'DodgerBlue',
    height: '5px',
    continuous: true,
    duration: 3000,
  },

  plugins: [],

  components: true,

  buildModules: [
    '@nuxtjs/vuetify',
    '@nuxt/typescript-build',
    '@nuxtjs/eslint-module',
  ],

  modules: [],

  vuetify: {
    customVariables: ['~/assets/scss/variables.scss'],
    optionsPath: './vuetify.options.js',
    treeShake: true,
    options: {
      customProperties: true,
    },
  },

  build: {},
  eslint,
  typescript,
};
