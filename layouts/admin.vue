<template>
  <div>
    <v-app-bar app class="bg-dark">Admin</v-app-bar>
    <nuxt />
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class AdminLayout extends Vue {}
</script>
