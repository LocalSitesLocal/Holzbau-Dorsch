import { preview } from 'vite';
import { viteOptions } from './vite-options.mjs';

const server = await preview({
  ...viteOptions,
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
});

server.printUrls();
