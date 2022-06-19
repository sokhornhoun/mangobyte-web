<template>
  <div>
    <v-app-bar app absolute class="app-header" flat elevate-on-scroll>
      <v-container class="py-0 fill-height">
        <Logo />

        <v-spacer></v-spacer>
        <v-btn class="d-block d-md-none" text @click="toggleClass()">
          <v-app-bar-nav-icon class="white--text" />
        </v-btn>

        <div
          class="navigation"
          :class="[isActive ? 'd-block' : '']"
          @click="isActive = !isActive"
        >
          <ul class="navbar-nav">
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/"> Service </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/portfolio"> Portfolio </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/project-flow">
                Project Flow
              </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/crew"> Crew </n-link>
            </li>
            <li class="nav-item" text>
              <n-link class="nav-link" nuxt to="/about"> About </n-link>
            </li>
            <li class="nav-item">
              <v-btn
                class="white--text"
                color="mangobyte"
                depressed
                nuxt
                target="_blank"
                to="/contact"
              >
                Contact
              </v-btn>
            </li>
          </ul>
        </div>
      </v-container>
    </v-app-bar>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class Header extends Vue {
  isActive: Boolean = false;
  toggleClass() {
    alert('click');
    this.isActive = !this.isActive;
  }
}
</script>
