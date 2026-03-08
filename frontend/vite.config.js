import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'Star Sports Powerplay',
        short_name: 'Powerplay',
        description: 'Live T20 World Cup Dashboard',
        theme_color: '#002855', // Star Sports blue
        background_color: '#ffffff',
        display: 'standalone', // Makes it look like a native app (hides browser URL bar)
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/5330/5330295.png', // Temporary cricket icon
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'https://cdn-icons-png.flaticon.com/512/5330/5330295.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      },
      workbox: {
        // This tells the Service Worker to cache all JS, CSS, and HTML files
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      }
    })
  ],
})