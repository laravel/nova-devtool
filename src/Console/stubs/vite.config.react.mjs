import { defineConfig } from 'vite'
import nova from 'laravel-nova-devtool'

export default defineConfig({
  plugins: [
    nova({
      theme: 'react',
      input: '{{ react }}',
    }),
  ],
})
