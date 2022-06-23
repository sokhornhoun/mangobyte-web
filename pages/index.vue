<template>
  <div>
    <Header />
    <shared-lp-banner />
    <custom />
    <Footer />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class index extends Vue {}
</script>
