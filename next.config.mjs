import { createMDX } from 'fumadocs-mdx/next'

const withMDX = createMDX()

const ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://fkviking.github.io'
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/bot-user-docs'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://vikingtrade.pro'

const config = {
  basePath: BASE_PATH,
  env: {
    NEXT_PUBLIC_APP_URL: APP_URL,
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
    NEXT_PUBLIC_SITE_ORIGIN: ORIGIN,
  },
  // A static export has no image optimizer to call, so images must be served
  // as-is. Without this every `<Image>` points at a /_next/image/ 404.
  images: { unoptimized: true },
  output: 'export',
  reactStrictMode: true,
  trailingSlash: true,
}

export default withMDX(config)
