import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const root = import.meta.dirname;

// Serve "/about-us" from "about-us/index.html" locally, the same way Vercel's
// `cleanUrls` does in production. Without this, `vite dev` / `vite preview`
// only resolve the trailing-slash form ("/about-us/").
function cleanUrls() {
  const rewrite = (dir) => (req, _res, next) => {
    const [pathname, query] = (req.url ?? "/").split("?");
    if (
      !pathname.endsWith("/") &&
      !pathname.includes(".") &&
      existsSync(resolve(dir, `.${pathname}/index.html`))
    ) {
      req.url = `${pathname}/${query ? `?${query}` : ""}`;
    }
    next();
  };
  return {
    name: "clean-urls",
    configureServer(server) {
      server.middlewares.use(rewrite(root));
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite(resolve(root, "dist")));
    },
  };
}

// Static multi-page site. Each page is its own HTML entry so its CSS/JS stay
// isolated from the others (the drafts' global styles would clash otherwise).
export default defineConfig({
  appType: "mpa",
  plugins: [cleanUrls()],
  build: {
    // No page ships Vite-built JS modules, so skip the injected polyfill.
    modulePreload: { polyfill: false },
    rollupOptions: {
      input: {
        career: resolve(root, "index.html"),
        aboutUs: resolve(root, "about-us/index.html"),
        lifeAtSlower: resolve(root, "life-at-slower/index.html"),
        jobPortal: resolve(root, "job-portal/index.html"),
      },
    },
  },
});
