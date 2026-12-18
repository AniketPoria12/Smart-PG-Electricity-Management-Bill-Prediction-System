import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Smart-PG-Electricity-Management-Bill-Prediction-System/',
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    open: false
  }
});
