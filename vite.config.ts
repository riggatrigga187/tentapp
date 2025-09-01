import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react()
  ],
  server: {
    host: true, // Allow external connections for mobile testing
    https: false, // Set to true if you need HTTPS for testing
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
