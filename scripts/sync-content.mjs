/**
 * Turns the support team's `assets/` folder into the tree Fumadocs expects.
 *
 *   assets/ru/*.md     ->  content/docs/ru/*.md   + content/docs/ru/meta.json
 *   assets/en/*.md     ->  content/docs/en/*.md   + content/docs/en/meta.json
 *   assets/media/**    ->  public/media/**
 *
 * `content/` and `public/media/` are generated and git-ignored: `assets/` is the
 * only source of truth. Run via `pnpm sync` (also wired into predev/prebuild).
 */

import slugify from '@sindresorhus/slugify'
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { basename, extname, join } from 'node:path'

const SOURCE_DIR = 'assets'
const OUT_DIR = 'content/docs'
const MEDIA_DIR = join(SOURCE_DIR, 'media')
const MEDIA_OUT = 'public/media'

const LOCALES = ['ru', 'en']

const SIDEBAR_TITLE = { en: 'Documentation', ru: 'Документация' }

/**
 * Splits a `---`-delimited YAML header off the body. Only flat `key: value`
 * pairs are understood — that is the whole contract we ask authors to follow.
 */
export function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw)
  if (!match) return { data: {}, body: raw }

  const data = {}

  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(line.trim())
    if (!pair) continue

    data[pair[1]] = pair[2].trim().replace(/^["']|["']$/g, '')
  }

  return { data, body: raw.slice(match[0].length) }
}

/** Fumadocs renders `title` as the page heading, so a repeated H1 is dropped. */
export function stripLeadingHeading(body) {
  return body.replace(/^\s*#\s+.*(\r?\n)+/, '')
}

/**
 * Normalises every image to `/media/...`. Authors may write `pic.png`,
 * `media/pic.png` or `../media/pic.png` — all mean the same file. Fumadocs
 * resolves the result against `public/` and adds the base path itself, so the
 * base path must NOT appear here.
 *
 * Returns the rewritten body and the media files it referenced.
 */
export function rewriteMediaPaths(body) {
  const referenced = new Set()

  const resolve = (url) => {
    const trimmed = url.trim()
    if (/^(https?:|data:|#|mailto:)/i.test(trimmed)) return url

    const path = trimmed.split(/[?#]/)[0]
    const index = path.lastIndexOf('media/')
    const relative = index === -1 ? basename(path) : path.slice(index + 'media/'.length)

    referenced.add(relative)

    return `/media/${relative}`
  }

  const rewritten = body
    .replace(/(!\[[^\]]*\]\()([^)\s]+)/g, (_, prefix, url) => `${prefix}${resolve(url)}`)
    .replace(/(<(?:img|video|source)\b[^>]*?\ssrc=")([^"]+)/gi, (_, prefix, url) => `${prefix}${resolve(url)}`)

  return { body: rewritten, referenced }
}

/** Page order: explicit `section` first, then alphabetical; `index` always leads. */
function compare(a, b) {
  if (a.slug === 'index') return -1
  if (b.slug === 'index') return 1
  if (a.section !== b.section) return a.section - b.section

  return a.slug.localeCompare(b.slug)
}

function serialize(data) {
  const lines = Object.entries(data)
    .filter(([, value]) => value !== undefined && value !== '')
    .map(([key, value]) => `${key}: ${JSON.stringify(String(value))}`)

  return `---\n${lines.join('\n')}\n---\n\n`
}

async function readLocale(locale) {
  const dir = join(SOURCE_DIR, locale)
  if (!existsSync(dir)) return []

  const entries = await readdir(dir, { withFileTypes: true })
  const pages = []

  for (const entry of entries) {
    if (!entry.isFile() || extname(entry.name).toLowerCase() !== '.md') continue

    const raw = await readFile(join(dir, entry.name), 'utf8')
    const { data, body } = parseFrontmatter(raw)
    const media = rewriteMediaPaths(stripLeadingHeading(body))
    const slug = slugify(data.slug ?? basename(entry.name, extname(entry.name)))
    const section = Number.parseFloat(data.section)

    if (!data.title) {
      console.warn(`sync: ${locale}/${entry.name} has no \`title\` — falling back to the filename`)
    }

    pages.push({
      slug,
      section: Number.isFinite(section) ? section : Number.POSITIVE_INFINITY,
      frontmatter: {
        title: data.title ?? slug,
        description: data.description,
      },
      body: media.body.trimStart(),
      referenced: media.referenced,
      source: `${locale}/${entry.name}`,
    })
  }

  return pages.sort(compare)
}

async function writeLocale(locale, pages) {
  const dir = join(OUT_DIR, locale)
  await mkdir(dir, { recursive: true })

  const seen = new Map()

  for (const page of pages) {
    const clash = seen.get(page.slug)
    if (clash) throw new Error(`sync: ${page.source} and ${clash} both map to the slug "${page.slug}"`)
    seen.set(page.slug, page.source)

    await writeFile(join(dir, `${page.slug}.md`), serialize(page.frontmatter) + page.body, 'utf8')
  }

  await writeFile(
    join(dir, 'meta.json'),
    `${JSON.stringify({ title: SIDEBAR_TITLE[locale] ?? locale, pages: pages.map((page) => page.slug) }, null, 2)}\n`,
    'utf8',
  )
}

async function syncMedia() {
  await rm(MEDIA_OUT, { force: true, recursive: true })
  if (!existsSync(MEDIA_DIR)) return 0

  await cp(MEDIA_DIR, MEDIA_OUT, { recursive: true })
  const entries = await readdir(MEDIA_OUT, { recursive: true, withFileTypes: true })

  return entries.filter((entry) => entry.isFile()).length
}

/**
 * A missing image is a build failure deep inside the bundler, so it is caught
 * here instead — the author gets the file and the image name, not a stack.
 */
function reportMissingMedia(pages) {
  const missing = pages.flatMap((page) =>
    [...page.referenced]
      .filter((file) => !existsSync(join(MEDIA_DIR, file)))
      .map((file) => `  ${page.source} references ${file}, which is not in ${MEDIA_DIR}/`),
  )

  if (missing.length > 0) {
    throw new Error(`sync: missing media files\n${missing.join('\n')}`)
  }
}

async function main() {
  await rm(OUT_DIR, { force: true, recursive: true })

  const all = []

  for (const locale of LOCALES) {
    const pages = await readLocale(locale)
    await writeLocale(locale, pages)
    all.push(...pages)
    console.log(`sync: ${locale} — ${pages.length} page(s)`)
  }

  reportMissingMedia(all)

  console.log(`sync: media — ${await syncMedia()} file(s)`)
}

await main()
