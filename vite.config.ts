import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    svelte()
  ],
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.src.html',
        rekapCsv: 'tools/rekap-csv/index.src.html',
        bookingJasa: 'tools/booking-jasa/index.src.html'
      }
    }
  }
});
