import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths';
import * as path from "node:path";



export default defineConfig({
  plugins: [react(), tsconfigPaths],

  resolve: {
    alias: {
      '@app': path.resolve(__dirname, './src/app'),
      '@entities': path.resolve(__dirname, './src/entities'),
      '@shared': path.resolve(__dirname, './src/shared'),
      '@shared-contract': path.resolve(__dirname, '../shared'),
      '@pages': path.resolve(__dirname, "./src/pages"),
      '@features': path.resolve(__dirname, "./src/features"),
      '@ui': path.resolve(__dirname, "./src/ui"),
    }
  },

  server: {
    fs: {
      allow: ['..']
    }
  }
})
