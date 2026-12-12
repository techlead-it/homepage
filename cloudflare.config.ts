import { defineConfig } from "cf/config";

/**
 * `cf migrate` で wrangler.jsonc から変換した設定。
 * 静的アセットは Vite の client build 出力を plugin が扱う。
 */
export default defineConfig({
  worker: {
    name: "homepage",
    compatibilityDate: "2026-07-01",
    entrypoint: "./src/server/index.tsx",
    previewUrls: true,
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*", "/preview/*"],
    },
    domains: ["techlead-it.com"],
  },
});
