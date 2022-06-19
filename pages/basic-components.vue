<template>
  <div>
    <BannerTwo />
    <AllComponents />
  </div>
</template>

<script>
export default {
  components: {
    BannerTwo: () => import('@/components/shared/lp-banner/BannerTwo'),
    AllComponents: () => import('@/components/basic/AllComponents'),
  },

  data() {
    return {};
  },
};
</script>
