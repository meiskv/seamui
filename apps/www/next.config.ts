import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The docs site is fully static (no route handlers, middleware, or runtime
  // env), so it ships as plain files to Cloudflare Workers Static Assets.
  // `next build` writes them to `out/`; `wrangler.jsonc` serves that folder.
  output: "export",
}

export default nextConfig
