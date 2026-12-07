import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Requests to /api/... are forwarded to your backend on port 8000,
// so /api/stations in the browser hits http://localhost:8000/stations.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
