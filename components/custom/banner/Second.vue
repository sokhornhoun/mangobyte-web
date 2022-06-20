<template>
  <div>
    <div class="banner2-component">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" md="8" class="d-flex align-center">
            <div class="text-center">
              <h2 class="banner2-title font-weight-light">
                I’m Johanthan Doe, an
                <span class="font-weight-bold">
                  Entreprenuer, Designer & Front-end Developer,
                </span>
                Making
              </h2>

              <div class="mt-16 pt-2">
                <v-btn
                  nuxt
                  large
                  to="/"
                  class="btn-custom-lg btn-arrow"
                  depressed
                  color="warning"
                  elevation="0"
                >
                  <span>Check My Work</span>
                  <i class="mdi mdi-arrow-right"></i>
                </v-btn>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class Second extends Vue {}
</script>
