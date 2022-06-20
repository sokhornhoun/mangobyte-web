<template>
  <div>
    <div class="mini-spacer">
      <v-container>
        <v-row justify="center">
          <v-col cols="12" sm="10" md="12" lg="8">
            <div>
              <h4 class="font-weight-medium contact-title mt-0">
                Quick Contact
              </h4>
              <form>
                <v-row class="mt-15">
                  <v-col cols="12" md="6" class="py-0">
                    <v-text-field
                      v-model="name"
                      label="Name"
                      outlined
                      placeholder="Name"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" md="6" class="py-0">
                    <v-text-field
                      v-model="email"
                      label="Email"
                      outlined
                      type="email"
                      placeholder="Email"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12" class="py-0">
                    <v-textarea
                      name="message"
                      outlined
                      label="Message"
                      rows="3"
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-btn
                  nuxt
                  to="/"
                  class="btn-custom-md btn-orange-gradient mt-12"
                  outlined
                  color="white"
                  elevation="0"
                >
                  Submit
                </v-btn>
              </form>
            </div>
          </v-col>
          <v-col cols="12" sm="10" md="12" lg="4">
            <div class="warning contact-detail-card">
              <h2 class="detail-title font-weight-medium white--text">
                Mango Byte
              </h2>
              <p class="mt-15 op-8 mb-0 white--text">251 546 9442</p>
              <p class="op-8 mb-8 white--text">info@mango-byte.com</p>
              <p class="mt-15 op-8 mb-0 white--text">
                Aquation, #540 Koh Pich St, Koh Pich (Diamond Island),
              </p>
              <p class="op-8 mb-0 white--text">Phnom Penh 120101, Cambodia</p>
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
export default class Contact extends Vue {
  name: string = '';
  email: string = '';
  message: string = '';
}
</script>
