import { defineConfig } from "vite";

export default defineConfig({
  appType: "spa",
  server: {
    port: 5176,
    strictPort: true,
    proxy: {
      "/api": { target: "http://127.0.0.1:8790", rewrite: (path) => path.replace(/^\/api/, "") },
    },
  },
  preview: {
    port: 5176,
    strictPort: true,
    proxy: {
      "/api": { target: "http://127.0.0.1:8790", rewrite: (path) => path.replace(/^\/api/, "") },
    },
  },
  build: {
    rollupOptions: {
      external: [/^\/assets\//],
    },
  },
});
