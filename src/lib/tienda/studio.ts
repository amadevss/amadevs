/** Studio: lo que se vende en /shop. El zip vive en el S3 privado. */
export const STUDIO = {
  name: "Studio",
  priceCents: 2200,
  currency: "usd",
  zipKey: "tienda/studio/Studio-Windows.zip",
  maxZipBytes: 300 * 1024 * 1024,
} as const;
