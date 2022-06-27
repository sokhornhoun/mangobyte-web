<template>
  <div>
    <v-app>
      <admin-navigation />
      <v-main class="mx-5 my-8">
        <nuxt />
      </v-main>
    </v-app>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class AdminLayout extends Vue {}
</script>
