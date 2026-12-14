import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/quiz-platform/",
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});
