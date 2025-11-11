import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/MalinRosenquist/school-testing-assignment-e2e/",
  plugins: [react(), tailwindcss()],
});
