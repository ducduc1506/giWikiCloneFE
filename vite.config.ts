import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "path"; // ✅ dùng import * as path

export default defineConfig({
  plugins: [react()],
  define: {
    "global.crypto": "crypto",
  },
  optimizeDeps: {
    include: ["crypto-browserify"],
  },
  resolve: {
    alias: {
      crypto: "crypto-browserify",
      "@": path.resolve(__dirname, "src"), // ✅ alias cho src
    },
  },
});
