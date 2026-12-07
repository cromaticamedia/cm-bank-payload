type DbTarget = 'dev' | 'prod'

const LOCAL_HOST = /@(localhost|127\.0\.0\.1|0\.0\.0\.0|host\.docker\.internal)[:/]/

const resolveTarget = (): DbTarget => {
  const isProd = process.env.ENV_IS_PROD

  if (isProd === undefined) {
    throw new Error(`ENV_IS_PROD must be "TRUE" or "FALSE", received "${isProd}"`)
  }
  const response = isProd === 'TRUE' ? 'prod' : 'dev'
  return response
}

export const resolveDatabaseURL = (): string => {
  const target = resolveTarget()
  const key = target === 'prod' ? 'DATABASE_PROD_URL' : 'DATABASE_DEV_URL'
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

/** For logging. Host and database only, never the credentials. */
export const describeDatabase = (): string => {
  const target = resolveTarget()
  const url = resolveDatabaseURL()
  const host = url.split('@').pop()?.split('?')[0] ?? 'unknown'

  return `${target} → ${host}`
}
