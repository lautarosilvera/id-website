import { defineConfig } from "vite";

export default defineConfig({
  appType: "spa",
  server: {
    port: 5176,
    strictPort: true,
    proxy: {
      "/api": { target: "https://nexq.fun", changeOrigin: true },
    },
  },
  preview: {
    port: 5176,
    strictPort: true,
    proxy: {
      "/api": { target: "https://nexq.fun", changeOrigin: true },
    },
  },
  build: {
    rollupOptions: {
      external: [/^\/assets\//],
    },
  },
});
