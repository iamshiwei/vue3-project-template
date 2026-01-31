import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import UnoCSS from 'unocss/vite'
// import Page from 'vite-plugin-pages'

import VueRouter from 'unplugin-vue-router/vite'
// https://vite.dev/config/
export default defineConfig({
  // plugins: [vue(), vueJsx(), vueDevTools(), Page()],
  plugins: [
    UnoCSS(),
    // 需要注意的是vue的插件需要放在路由插件的后面
    VueRouter({
      // options
    }),
    vue(),
    vueJsx(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
