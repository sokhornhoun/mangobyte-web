<template>
  <div>
    <Banner />
    <AllCustomComponents />
  </div>
</template>

<script>
export default {
  name: 'IndexPage',
  components: {
    Banner: () => import('@/components/shared/lp-banner/Banner'),
    AllCustomComponents: () =>
      import('@/components/custom/AllCustomComponents'),
  },

  data() {
    return {};
  },
};
</script>
