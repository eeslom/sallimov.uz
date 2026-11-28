<script setup lang="ts">
const { $gsap } = useNuxtApp()

onMounted(() => {
  $gsap.to('.main_text', {
    scale: 2,
    opacity: 0,
    scrollTrigger: {
      start: '0%',
      end: '55%',
      scrub: true,
    },
  })
})
</script>

<template>
  <main id="main_section" class="flex h-max items-center justify-center min-h-dvh">
    <h1 class="main_text" text-3xl font-bold text-center z--1 sm:text-5xl>
      {{ $t('name') }}
    </h1>
  </main>
</template>
