<template>
  <router-view v-slot="{ Component }">
    <Layout_View v-if="!isAuthRoute">
      <component :is="Component" />
    </Layout_View>
    <component :is="Component" v-else />
  </router-view>
</template>

<script lang="ts" setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const isAuthRoute = route.path === '/login' || route.path === '/register'
</script>
