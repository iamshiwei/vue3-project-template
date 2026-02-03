<template>
  <div>
    <h1>404</h1>
    <RouterView />
    <button @click="router.back()">返回</button>
  </div>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
<style lang=""></style>
