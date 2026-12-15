import { defineConfig } from 'vite';

const apiProxyTarget = process.env.API_PROXY_TARGET ?? 'http://127.0.0.1:3001';

export default defineConfig({
  server: {
    host: '127.0.0.1',
    proxy: {
      '/api': apiProxyTarget,
    },
  },
});
