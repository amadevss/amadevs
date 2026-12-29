/**
 * `sql` y `db` sobre el driver estándar `pg`, con la misma forma que daba @vercel/postgres.
 * Así la app funciona igual con el Postgres del VPS que con Neon.
 */
import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from "pg";

export type { QueryResultRow };

const globalForPg = globalThis as unknown as { pgPool?: Pool };

/** El pool se crea hasta la primera consulta, para que el build no necesite la base. */
function pool(): Pool {
  if (!globalForPg.pgPool) {
    const url = process.env.POSTGRES_URL;
    if (!url) throw new Error("Falta POSTGRES_URL");
    const created = new Pool({ connectionString: url });
    created.on("error", (error) => console.error("[pg] conexión inactiva con error", error));
    globalForPg.pgPool = created;
  }
  return globalForPg.pgPool;
}

function toText(strings: TemplateStringsArray): string {
  return strings.reduce((text, part, index) => `${text}$${index}${part}`);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = any;

export const db = {
  query<T extends QueryResultRow = Row>(text: string, values?: unknown[]): Promise<QueryResult<T>> {
    return pool().query<T>(text, values);
  },
  /** Conexión propia, para transacciones. Hay que llamar a `release()` al terminar. */
  connect(): Promise<PoolClient> {
    return pool().connect();
  },
};

export function sql<T extends QueryResultRow = Row>(
  strings: TemplateStringsArray,
  ...values: unknown[]
): Promise<QueryResult<T>> {
  return db.query<T>(toText(strings), values);
}

sql.query = db.query;
