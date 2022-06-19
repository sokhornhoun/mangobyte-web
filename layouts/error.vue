<template>
  <v-main>
    <shared-lp-banner-error />
  </v-main>
</template>

<script lang="ts">
import { Component, Vue, Prop } from 'nuxt-property-decorator';
import { ObjectLiteral } from '~/contracts';

@Component({
  layout: 'empty',
})
export default class ErrorLayout extends Vue {
  @Prop({ type: Object }) error!: ObjectLiteral;

  pageNotFound: string = '404 Not Found';
  otherError: string = 'An error occurred';

  head() {
    const title =
      this.error.statusCode === 404 ? this.pageNotFound : this.otherError;
    return {
      title,
    };
  }
}
</script>

<style scoped>
h1 {
  font-size: 20px;
}
</style>
