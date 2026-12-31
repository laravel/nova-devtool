import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import nova from '@laravel-nova/vite'

export default defineConfig({
  plugins: [
    vue(),
    nova({
      vue: '{{ vue }}',
      react: '{{ react }}',
    }),
  ],
})
