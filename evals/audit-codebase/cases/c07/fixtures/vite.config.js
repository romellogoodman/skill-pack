import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { getBuildInfo } from './src/lib/buildInfo.js';

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_INFO__: JSON.stringify(getBuildInfo()),
  },
});
