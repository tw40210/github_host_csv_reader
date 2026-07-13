import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub Pages serves from /repo-name/ — use '/' for local dev
  base: mode === 'production' ? '/github_host_csv_reader/' : '/',
}))
