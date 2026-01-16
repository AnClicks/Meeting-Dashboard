import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/

export default defineConfig({
  plugins: [react(),tailwindcss()],
  theme: {
    colors:{
        'button-background' : '#738ba0',
        'green-500' : '#3cddc6' 

    }
  }
})
