import { execFileSync } from 'node:child_process'

const CONTENT_DIR = 'assets'

const ISO_DATE = /^\d{4}-\d{2}-\d{2}T/

let cache: Map<string, string> | null = null

/**
 * ISO date of the commit that last touched a content file, keyed by its path relative to the
 * content directory. Null when git history does not reach the file — a shallow clone, an
 * uncommitted page, or a build running outside a repository.
 */
export function lastModified(contentPath: string): string | null {
  cache ??= readHistory()

  return cache.get(`${CONTENT_DIR}/${contentPath}`) ?? null
}

function readHistory(): Map<string, string> {
  const dates = new Map<string, string>()

  let log: string
  try {
    log = execFileSync('git', ['log', '--pretty=format:%cI', '--name-only', '--', CONTENT_DIR], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
  } catch {
    return dates
  }

  let commitDate = ''

  for (const line of log.split('\n')) {
    if (line === '') continue

    if (ISO_DATE.test(line)) {
      commitDate = line
      continue
    }

    if (!dates.has(line)) dates.set(line, commitDate)
  }

  return dates
}
