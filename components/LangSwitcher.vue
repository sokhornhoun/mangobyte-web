<template>
  <div class="text-center pt-7">
    <v-menu offset-y transition="scale-transition">
      <template #activator="{ on, attrs }">
        <v-btn icon small color="warning" v-bind="attrs" v-on="on">
          <v-icon>mdi-web </v-icon>
        </v-btn>
      </template>
      <v-list>
        <v-list-item
          v-for="locale in availableLocales"
          :key="locale.code"
          link
          dense
        >
          <v-list-item-subtitle @click="changeLang(locale.code)">
            {{ locale.name }}
          </v-list-item-subtitle>
        </v-list-item>
      </v-list>
    </v-menu>
  </div>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class LangSwitcher extends Vue {
  availableLocales = this.$i18n.locales;

  changeLang(code: string) {
    this.$i18n.setLocale(code);
    this.$vuetify.lang.current = code;
  }
}
</script>
