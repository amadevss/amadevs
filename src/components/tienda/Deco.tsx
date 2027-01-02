/* Ornamentos art déco de la tienda: dibujos propios en SVG. */
export function DecoFan({ className = "" }: { className?: string }) {
  return (
    <svg className={`sx-fan ${className}`} viewBox="0 0 800 420" aria-hidden="true" preserveAspectRatio="xMidYMax slice">
      {Array.from({ length: 25 }, (_, i) => {
        const a = Math.PI * (i / 24);
        const p = (r: number) => [(400 - Math.cos(a) * r).toFixed(1), (420 - Math.sin(a) * r).toFixed(1)];
        const [x1, y1] = p(90);
        const [x2, y2] = p(520);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
      {[90, 130, 138, 250, 390].map((r) => (
        <path key={r} d={`M${400 - r} 420a${r} ${r} 0 0 1 ${r * 2} 0`} />
      ))}
    </svg>
  );
}

/** Título de sección con rombo y doble línea. */
export function Movimiento({ numero, titulo, nota }: { numero: string; titulo: string; nota: string }) {
  return (
    <header className="text-center">
      <span className="sx-medalla" aria-hidden="true">
        <span>{numero}</span>
      </span>
      <h2 className="sx-titulo mt-5 text-3xl sm:text-4xl">{titulo}</h2>
      <p className="mx-auto mt-2 max-w-md text-muted">{nota}</p>
    </header>
  );
}

/** Captura real de Studio, en el tema que está viendo la persona. */
export function Captura({ nombre, alt, width, height }: { nombre: string; alt: string; width: number; height: number }) {
  return (
    <figure className="sx-marco">
      {(["light", "dark"] as const).map((tema) => (
        // eslint-disable-next-line @next/next/no-img-element -- ya vienen comprimidas en WebP
        <img
          key={tema}
          src={`/tienda/studio/${nombre}-${tema}.webp`}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={tema === "light" ? "block h-auto w-full dark:hidden" : "hidden h-auto w-full dark:block"}
        />
      ))}
    </figure>
  );
}
