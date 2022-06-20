<template>
  <div class="banner-wrapper">
    <v-container>
      <v-row justify="center">
        <v-col cols="12" md="7" lg="6" class="d-flex align-center">
          <div class="text-center text-md-left">
            <h1 class="banner-title font-weight-bold white--text">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Expedita, voluptates.
            </h1>
          </div>
        </v-col>
        <v-col cols="12" md="5" lg="4">
          <v-img
            :src="require('@/assets/images/landingpage/banner-img.png')"
            alt="banner"
          />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
<script script="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class Banner extends Vue {}
</script>
