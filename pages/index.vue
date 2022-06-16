<template>
  <div>
    <Banner />
    <AllCustomComponents />
    <ComingSoon />
  </div>
</template>

<script>
export default {
  name: 'IndexPage',
  components: {
    Banner: () => import('@/components/shared/lp-banner/Banner'),
    ComingSoon: () => import('@/components/shared/coming-soon/ComingSoon'),
    AllCustomComponents: () =>
      import('@/components/custom/AllCustomComponents'),
  },

  data() {
    return {};
  },
  head() {
    return {
      title: 'NuxtJs UI kit | Free UI kit built with Vuetify',
      meta: [
        {
          hid: 'description',
          name: 'Next Ui Kit',
          content: 'Next Ui Kit is the best way',
        },
      ],
    };
  },
};
</script>
