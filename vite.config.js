import { readFileSync } from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const { headers } = JSON.parse(readFileSync("./vercel.json", "utf8"));

export default defineConfig({
  plugins: [react()],
  // `npm run preview` sends the same headers as the live site, so problems show up here first.
  preview: {
    headers: Object.fromEntries(headers.flatMap((rule) => rule.headers).map(({ key, value }) => [key, value])),
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    testTimeout: 15_000,
    // Tests never reach a real database: this address cannot exist.
    env: {
      VITE_SUPABASE_URL: "https://database-down.invalid",
      VITE_SUPABASE_PUBLISHABLE_KEY: "test-key",
    },
  },
});
