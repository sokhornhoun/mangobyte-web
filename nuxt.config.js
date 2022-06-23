import {
  eslint,
  typescript,
  i18n,
  vuetify,
  webpackOptimisations,
} from './config';

export default {
  ssr: false,
  server: {
    host: process.env.HOST || 'localhost',
    port: process.env.PORT || 3000,
  },
  head: {
    titleTemplate: 'Mango Byte',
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

  plugin: [],

  loading: {
    color: 'DodgerBlue',
    height: '5px',
    continuous: true,
    duration: 3000,
  },

  components: true,

  buildModules: [
    '@nuxt/typescript-build',
    '@nuxtjs/eslint-module',
    '@nuxtjs/vuetify',
    'nuxt-webpack-optimisations',
  ],

  modules: ['@nuxtjs/i18n', '@nuxtjs/dayjs'],

  build: {},
  i18n,
  eslint,
  vuetify,
  typescript,
  webpackOptimisations,
};
