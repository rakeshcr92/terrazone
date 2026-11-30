import { defineConfig, PluginOption } from "vite";
import { enterDevPlugin, enterProdPlugin } from "vite-plugin-enter-dev";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const plugins = [...enterProdPlugin()];

  if (mode === "development") {
    plugins.push(...enterDevPlugin());
  }

  // Builds default to the GitHub Pages project subpath so the existing deployed
  // URL keeps working; the dev server runs at the root. When the landing page
  // and app move onto the shared custom domain, build with BASE_PATH=/ instead.
  const base = process.env.BASE_PATH ?? (command === "build" ? "/terrazone/" : "/");

  return {
    server: {
      host: "::",
      port: 8080,
    },
    plugins: plugins.filter(Boolean) as PluginOption[],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    base,
    build: {
      outDir: "dist",
    },
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.ts",
      globals: true,
    },
  };
});