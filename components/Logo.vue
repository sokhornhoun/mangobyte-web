<template>
  <div>
    <NLink to="/">
      <v-img
        :src="require('@/assets/images/logos/mangobyte-logo.png')"
        alt="logo"
      />
    </NLink>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class Logo extends Vue {}
</script>
