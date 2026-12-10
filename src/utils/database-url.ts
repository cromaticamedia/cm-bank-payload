import type { postgresAdapter } from '@payloadcms/db-postgres'

type PoolConfig = Parameters<typeof postgresAdapter>[0]['pool']
type DbTarget = 'dev' | 'prod'

const LOCAL_HOST = /@(localhost|127\.0\.0\.1|0\.0\.0\.0|host\.docker\.internal)[:/]/
const SUPABASE_POOLER = /\.pooler\.supabase\.com:(\d+)\//

const resolveTarget = (): DbTarget => {
  const isProd = process.env.ENV_IS_PROD

  if (isProd === undefined) {
    throw new Error(`ENV_IS_PROD must be "TRUE" or "FALSE", received "${isProd}"`)
  }
  return isProd === 'TRUE' ? 'prod' : 'dev'
}

// Migrations need a stable session (advisory locks, multi-statement
// transactions), which the transaction pooler does not guarantee.
// Scripts that migrate set DB_MIGRATE=TRUE to get the session pooler URL.
const isMigrating = (): boolean => process.env.DB_MIGRATE === 'TRUE'

const resolveKey = (target: DbTarget): string => {
  if (target === 'dev') return 'DATABASE_DEV_URL'
  return isMigrating() ? 'DATABASE_PROD_MIGRATE_URL' : 'DATABASE_PROD_URL'
}

export const resolveDatabaseURL = (): string => {
  const target = resolveTarget()
  const key = resolveKey(target)
  const url = process.env[key]

  if (!url) {
    throw new Error(`${key} is not set, required for the "${target}" database target`)
  }

  // Both targets, because node-postgres does not fail on an unparseable
  // connection string: it quietly falls back to its own default host, which is
  // literally "base". The deploy then dies with `getaddrinfo ENOTFOUND base`
  // three layers away, naming neither this variable nor the real problem.
  // The usual cause is copying the value out of .env with its surrounding
  // quotes, which are the file format's syntax and not part of the value.
  if (!/^postgres(ql)?:\/\//.test(url)) {
    throw new Error(
      `${key} is not a Postgres connection string. It must start with ` +
        `"postgresql://", but it starts with ${JSON.stringify(url.slice(0, 14))}. ` +
        `If you pasted this into a hosting dashboard, drop the surrounding ` +
        `quotes and the variable name: the value is the bare URL.`,
    )
  }

  if (target === 'prod' && !isMigrating()) {
    // Session mode pins one Postgres connection per client. With 13 build
    // workers or several serverless instances it hits the pool_size cap
    // (EMAXCONNSESSION) almost immediately. Runtime must use port 6543.
    const port = url.match(SUPABASE_POOLER)?.[1]
    if (port === '5432') {
      throw new Error(
        'DATABASE_PROD_URL points at the Supabase session pooler (port 5432). ' +
          'Use the transaction pooler (port 6543) for runtime and builds, and ' +
          'keep the session pooler in DATABASE_PROD_MIGRATE_URL for migrations.',
      )
    }
  }

  if (target === 'dev') {
    // Both of these mean someone edited .env in a hurry. Refusing is cheap,
    // seeding production is not.
    if (url === process.env.DATABASE_PROD_URL) {
      throw new Error(
        'DATABASE_DEV_URL and DATABASE_PROD_URL are the same connection string. ' +
          'Refusing to run against the dev target.',
      )
    }

    if (!LOCAL_HOST.test(url)) {
      throw new Error(
        'DATABASE_DEV_URL does not point at a local host. Refusing to use it ' +
          'as the dev target, because the scripts that ask for "dev" delete and ' +
          'recreate data. If this is intentional, widen LOCAL_HOST in ' +
          'src/utils/database-url.ts.',
      )
    }
  }

  return url
}

const resolvePoolSize = (): number => {
  const raw = process.env.DATABASE_POOL_SIZE
  if (raw === undefined || raw === '') return 10 // node-postgres default

  const size = Number(raw)
  if (!Number.isInteger(size) || size < 1) {
    throw new Error(`DATABASE_POOL_SIZE must be a positive integer, received "${raw}"`)
  }
  return size
}

/** Full pool config for postgresAdapter. */
export const resolvePoolConfig = (): PoolConfig => ({
  connectionString: resolveDatabaseURL(),
  max: resolvePoolSize(),
  // Serverless instances stay warm between requests; release idle
  // connections so a frozen instance does not hold pooler slots.
  idleTimeoutMillis: 10_000,
  connectionTimeoutMillis: 10_000,
})

export const isDevTarget = (): boolean => resolveTarget() === 'dev'

/** For logging. Host and database only, never the credentials. */
export const describeDatabase = (): string => {
  const target = resolveTarget()
  const url = resolveDatabaseURL()
  const host = url.split('@').pop()?.split('?')[0] ?? 'unknown'
  const mode = isMigrating() ? ' (migrate)' : ''

  return `${target}${mode} → ${host}`
}
