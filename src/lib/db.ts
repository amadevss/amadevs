/**
 * Acceso a la base de datos (Postgres estándar vía `pg`: sirve con el VPS o con Neon).
 *
 * `sql` es un tagged template parametrizado y seguro contra inyección:
 *   const { rows } = await sql`select * from service where slug = ${slug}`;
 *
 * Lee la conexión de `process.env.POSTGRES_URL`.
 */
export { sql, db } from "./pg";
