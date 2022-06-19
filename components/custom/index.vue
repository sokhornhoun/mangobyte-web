<template>
  <div>
    <custom-banner-b-text />
    <custom-banner-first />
    <custom-banner-second />
    <custom-feature-text />
    <custom-feature-one />
    <custom-feature-two />
    <custom-feature-three />
    <custom-portfolio-text />
    <custom-portfolio />
    <custom-team-text />
    <custom-team />
    <custom-contact-text />
    <custom-contact />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class index extends Vue {}
</script>
