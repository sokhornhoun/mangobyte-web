<template>
  <div>
    <v-navigation-drawer
      v-model="drawer"
      :mini-variant="miniVariant"
      permanent
      app
    >
      <v-app-bar dense elevation="0" @click.stop="miniVariant = !miniVariant">
        <v-app-bar-nav-icon />
        <v-toolbar-title class="font-weight-bold black--text"
          >Admin</v-toolbar-title
        >
      </v-app-bar>

      <v-divider></v-divider>
      <v-list dense nav>
        <div>
          <v-list-item
            v-for="item in navigation"
            :key="item.name"
            link
            :to="item.to"
          >
            <v-list-item-icon class="warning--text">
              <v-icon>{{ item.icon }}</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title>{{ $t(item.name) }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </div>
        <div>
          <v-list-item to="#">
            <v-list-item-icon class="warning--text">
              <v-icon>mdi-logout</v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title>{{
                $t('admin.menu.logout')
              }}</v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </div>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';
import { NAVIGATION } from '~/constants/admin';

@Component
export default class Navigation extends Vue {
  navigation = NAVIGATION;
  miniVariant = false;
  clipped = true;
  drawer = true;
}
</script>
