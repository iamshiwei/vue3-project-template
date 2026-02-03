<template>
  <div class="text-5xl font-bold">home</div>
</template>
<script setup lang="ts">
import { registerSW } from 'virtual:pwa-register'
onMounted(() => {
  registerSW({
    immediate: true,

    onRegisteredSW(swUrl, registion) {
      setInterval(() => {
        registion?.update()
      }, 3600000)
    },
  })
})
</script>
<style scope></style>
<route lang="yaml">
meta:
  layout: default
</route>
