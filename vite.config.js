import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { DEFAULT_API_BASE_URL, DEFAULT_CHAT_API_BASE_URL } from "./src/constants/api.js";

// In development Vite proxies both backend services to avoid browser CORS.
// Production builds call their configured URLs directly, so both services must allow the site's origin.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const target = env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL;
  const chatTarget = env.VITE_CHAT_API_BASE_URL || DEFAULT_CHAT_API_BASE_URL;
  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api": { target, changeOrigin: true, secure: true, rewrite: (p) => p.replace(/^\/api/, "") },
        "/chat-api": { target: chatTarget, changeOrigin: true, secure: true, rewrite: (p) => p.replace(/^\/chat-api/, "") },
      },
    },
  };
});
