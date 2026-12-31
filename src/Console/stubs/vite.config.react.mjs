import { defineConfig } from 'vite'
import nova from '@laravel-nova/vite'

export default defineConfig({
  plugins: [
    nova({
      theme: 'react',
      input: '{{ react }}',
    }),
  ],
})
