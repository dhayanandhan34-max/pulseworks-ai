import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  // Send /api requests to our Express server (which talks to MongoDB Atlas)
  server: { proxy: { "/api": "http://localhost:5000" } },
});
