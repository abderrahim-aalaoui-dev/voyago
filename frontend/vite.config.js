import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/voyago/" : "/",
  plugins: [react()],
  server: {
    host: true,
  },
});