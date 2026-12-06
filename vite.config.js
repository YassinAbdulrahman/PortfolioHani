import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Enables React's automatic JSX runtime for local builds and Vercel deployments.
export default defineConfig({
  plugins: [react()],
});
