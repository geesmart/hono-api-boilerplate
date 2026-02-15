import { defineConfig } from 'vite'
import build from '@hono/vite-build/node'
import { resolve } from 'node:path'
import type { PluginOption } from 'vite'

export default defineConfig({
  resolve: {
    alias: {
      '~': resolve(__dirname, './src'),
    },
  },
  plugins: [
    build({
      entry: './src/index.ts',
      outputDir: './dist',
    }) as PluginOption,
  ],
})
