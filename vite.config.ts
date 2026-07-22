import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// base: "./" keeps asset paths relative so the build works when served from a
// GitHub Pages project subpath (https://<user>.github.io/<repo>/) without having
// to hardcode the repo name.
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
