import path from "node:path";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      remoteBindings: false,
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: {
        // Test-only values; the real ones come from .dev.vars / secrets
        bindings: {
          R2_API: "http://localhost",
          R2_BUCKET: "TESTBUCKET",
          R2_ACCESS_KEY_ID: "test",
          R2_SECRET_ACCESS_KEY: "test",
        },
      },
    }),
  ],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  test: {
    include: ["test/**/*.spec.ts"],
    coverage: {
      provider: "istanbul",
      include: ["src/**/*.ts"],
      reporter: ["text", "lcov", "clover", "json"],
    },
  },
});
