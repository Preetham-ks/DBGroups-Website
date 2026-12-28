import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL)

let pool: Pool | null = null
let db: NodePgDatabase<typeof schema>

try {
  if (!isDatabaseConfigured) {
    throw new Error('DATABASE_URL is not configured')
  }
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 3000,
  })
  db = drizzle(pool, { schema })
} catch {
  console.warn('[AI Studio] Database not connected — using mock')
  const noOp = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (d?: { data?: Record<string, unknown> }) => d?.data ?? {},
    update: async (d?: { data?: Record<string, unknown> }) => d?.data ?? {},
    delete: async () => ({}),
  }
  db = new Proxy(
    {},
    {
      get: (_, prop) => {
        if (prop === 'query') {
          return new Proxy({}, { get: () => noOp })
        }
        return () => {
          throw new Error('Database not connected (DATABASE_URL is not configured)')
        }
      },
    },
  ) as NodePgDatabase<typeof schema>
}

export { pool, db }
