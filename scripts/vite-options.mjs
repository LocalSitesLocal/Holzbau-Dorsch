import react from '@vitejs/plugin-react';

export const viteOptions = {
  configFile: false,
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
};
