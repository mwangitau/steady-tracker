import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages project sites (username.github.io/repo-name), set base
// to "/repo-name/". For Vercel, Netlify, or a custom domain / user page,
// leave it as "/". You can override at build time:
//   VITE_BASE_PATH=/steady-tracker/ npm run build
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
});
