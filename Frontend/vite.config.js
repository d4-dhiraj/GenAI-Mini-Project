import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
<<<<<<< HEAD
})
=======
  server: {
    watch: {
      usePolling: true
    },
    hmr: {
      overlay: true
    }
  }
})
>>>>>>> genai/main
