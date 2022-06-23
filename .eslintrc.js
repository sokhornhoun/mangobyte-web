module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
  },
  extends: [
    '@nuxtjs/eslint-config-typescript',
    'plugin:nuxt/recommended',
    'plugin:vue/recommended',
    'plugin:prettier/recommended',
  ],
  plugins: ['prettier'],
  rules: {
    'import/export': 0,
    'import/named': 0,
    'vue/require-component-is': 0,
    'vue/max-attributes-per-line': 0,
    'no-console': ['error', { allow: ['warn', 'error'] }],
    'vue/no-use-v-if-with-v-for': 0,
    'vue/require-default-prop': 0,
    'vue/comment-directive': 0,
    'vue/valid-v-slot': [
      'error',
      {
        allowModifiers: true,
      },
    ],
    'vue/html-self-closing': 0,
    'vue/singleline-html-element-content-newline': 0,
    'vue/no-unused-components': [
      'error',
      {
        ignoreWhenBindingPresent: true,
      },
    ],
    'prettier/prettier': ['error', { singleQuote: true }],
  },
  globals: {
    $nuxt: true,
  },
};
