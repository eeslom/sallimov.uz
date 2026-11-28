<script setup lang="ts">
const socials = computed(() => ([
  {
    name: 'instagram',
    url: 'https://www.instagram.com/sallimove/',
    icon: 'i-mage-instagram-circle',
    visible: true,
  },
  {
    name: 'telegram',
    url: 'https://t.me/sllmvv',
    icon: 'i-mage-telegram',
    visible: true,
  },
].filter(s => s.visible)))
</script>

<template>
  <header class="bg-background flex w-full items-center top-0 justify-center fixed z-30 backdrop-blur-lg" p="x4 y4 md:x12 md:y4 md:t4">
    <div class="mx-auto flex w-full items-center justify-between">
      <h3 text-xl font-bold>
        sallimov.uz
      </h3>
      <div flex gap-3 h-full items-center>
        <a v-for="(s, idx) in socials" :key="idx" target="_blank" class="group aspect-square inline-block duration-300 relative hover:scale-110" :href="s.url" :title="s.name">
          <div :class="s.icon" class="text-7" />
        </a>
      </div>
    </div>
  </header>
</template>
