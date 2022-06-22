<template>
  <div>
    <v-app-bar app class="app-header" flat elevate-on-scroll>
      <v-container class="py-0 fill-height">
        <Logo />

        <v-spacer />
        <div class="d-block d-md-none" text @click="toggleClass()">
          <v-app-bar-nav-icon />
        </div>

        <div
          class="navigation"
          :class="[isActive ? 'd-block' : '']"
          @click="isActive = !isActive"
        >
          <ul class="navbar-nav">
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/">
                {{ $t('common.headers.service') }}
              </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/portfolio">
                {{ $t('common.headers.portfolio') }}
              </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/project-flow">
                {{ $t('common.headers.projectFlow') }}
              </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/crew">
                {{ $t('common.headers.crew') }}
              </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/about">
                {{ $t('common.headers.about') }}
              </n-link>
            </li>
            <li class="nav-item">
              <n-link class="nav-link" color="warning" nuxt to="/contact">
                {{ $t('common.headers.contact') }}
              </n-link>
            </li>
          </ul>
        </div>
      </v-container>
      <lang-switcher />
    </v-app-bar>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class Header extends Vue {
  isActive: Boolean = false;
  toggleClass() {
    this.isActive = !this.isActive;
  }
}
</script>
