// Copia las variables de este proyecto de Vercel a su app en Coolify durante el build.
// Solo corre en un despliegue de producción de la rama `mover-variables`.
// Nunca imprime valores, solo nombres. No deja ninguna ruta ni archivo con secretos.
// Basado en: bryanoliveros.com/blog/variables-de-entorno-de-vercel-a-coolify

const RAMA = "mover-variables";
const COOLIFY = "https://vps.bryanoliveros.com";
const APP_UUID = "edypybacxueskq7minwpg39f";
const NOMBRES = ["DASHBOARD_USERNAME", "DASHBOARD_PASSWORD", "DASHBOARD_SESSION_SECRET", "MEDIA_S3_ACCESS_KEY", "MEDIA_S3_SECRET_KEY", "MEDIA_S3_REGION", "STRIPE_SECRET_KEY_LIVE", "STRIPE_SECRET_KEY_TEST", "STRIPE_WEBHOOK_SECRET", "CRON_SECRET", "BLOB_READ_WRITE_TOKEN"];
// La base que hoy usa la app. Llega a Coolify como ORIGEN_DATABASE_URL.
const BASE_ORIGEN = ["POSTGRES_URL_NON_POOLING", "POSTGRES_URL"];

async function main() {
  const env = process.env;
  if (env.VERCEL_ENV !== "production" || env.VERCEL_GIT_COMMIT_REF !== RAMA) return;

  const token = env.COOLIFY_API_TOKEN;
  if (!token) {
    console.log("[mover] Falta COOLIFY_API_TOKEN en este proyecto. No se copió nada.");
    return;
  }

  const data = [];
  const faltan = [];
  const agregar = (key, value) =>
    data.push({ key, value, is_preview: false, is_literal: true, is_multiline: value.includes("\n") });

  for (const nombre of NOMBRES) {
    if (env[nombre]) agregar(nombre, env[nombre]);
    else faltan.push(nombre);
  }

  const origen = BASE_ORIGEN.map((n) => env[n]).find(Boolean);
  if (origen) {
    // pg_dump necesita la conexión directa de Neon, no la del pooler.
    agregar("ORIGEN_DATABASE_URL", origen.replace("-pooler.", "."));
  } else {
    faltan.push("ORIGEN_DATABASE_URL");
  }

  const res = await fetch(`${COOLIFY}/api/v1/applications/${APP_UUID}/envs/bulk`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ data }),
  });

  if (!res.ok) {
    console.log(`[mover] Coolify respondió ${res.status}. No se copió nada.`);
    return;
  }
  console.log(`[mover] Copiadas: ${data.map((d) => d.key).join(", ")}`);
  if (faltan.length) console.log(`[mover] No existen aquí: ${faltan.join(", ")}`);
}

// Un fallo aquí no debe tumbar el despliegue ni imprimir datos.
main().catch(() => console.log("[mover] No se pudo conectar con Coolify."));
