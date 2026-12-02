import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const API = "https://travel-planner-backend-production-50620c95.up.railway.app";

// In dev the app calls /api/* and Vite forwards it to the backend, so the
// browser never hits CORS restrictions while developing.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": { target: API, changeOrigin: true, secure: true, rewrite: (p) => p.replace(/^\/api/, "") } } },
});
