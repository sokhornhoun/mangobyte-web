<template>
  <v-app dark>
    <!--v-if="$route.name!=='login'"-->
    <HeaderComp />
    <v-main>
      <nuxt />
    </v-main>
    <FooterComp />
  </v-app>
</template>

<script>
export default {
  name: 'DefaultPage',
  components: {
    HeaderComp: () => import('@/layouts/sections/Header'),
    FooterComp: () => import('@/layouts/sections/Footer'),
  },
  head() {
    return {
      title: 'NuxtJs UI kit | Free UI kit built with Vuetify',
      meta: [
        {
          hid: 'description',
          name: 'NuxtJs UI kit',
          content: 'NuxtJs UI kit is the best way',
        },
      ],
    };
  },
  methods: {},
};
</script>

<style></style>
