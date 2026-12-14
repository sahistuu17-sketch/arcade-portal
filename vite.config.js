import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// relative paths so it works on GitHub Pages (https://user.github.io/repo/)
export default defineConfig({ base: './', plugins: [react()] })
