<script setup lang="ts">
const route = useRoute()

const isAdmin = computed(() => route.path === '/admin' || route.path.startsWith('/admin/'))

useHead({
  title: () => (route.meta.title as string) || '',
  bodyAttrs: {
    class: 'font-sans',
  },
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <div id="app" class="flex flex-col min-h-screen overflow-x-hidden">
    <LayoutTheHeader v-if="!isAdmin" />
    <NuxtPage />
  </div>
</template>
