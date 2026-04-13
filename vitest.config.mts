import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: 'jsdom',
    alias: {
      '@ai-sdk/react': new URL('src/lib/contexts/__tests__/mocks/ai-sdk-react.ts', import.meta.url).pathname
    }
  },
})