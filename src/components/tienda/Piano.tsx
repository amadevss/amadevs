"use client";

import { useRef } from "react";

/* Una octava sintetizada en el navegador: sin audios de terceros. */
const NOTAS = [
  ["Do", 261.63],
  ["Re", 293.66],
  ["Mi", 329.63],
  ["Fa", 349.23],
  ["Sol", 392],
  ["La", 440],
  ["Si", 493.88],
  ["Do agudo", 523.25],
] as const;

export default function Piano() {
  const audio = useRef<AudioContext | null>(null);

  function tocar(frecuencia: number) {
    const ctx = (audio.current ??= new AudioContext());
    void ctx.resume();
    const ahora = ctx.currentTime;
    const volumen = ctx.createGain();
    volumen.gain.setValueAtTime(0.0001, ahora);
    volumen.gain.exponentialRampToValueAtTime(0.22, ahora + 0.01);
    volumen.gain.exponentialRampToValueAtTime(0.0001, ahora + 1.4);
    volumen.connect(ctx.destination);
    for (const armonico of [1, 2, 3]) {
      const tono = ctx.createOscillator();
      tono.type = armonico === 1 ? "triangle" : "sine";
      tono.frequency.value = frecuencia * armonico;
      const nivel = ctx.createGain();
      nivel.gain.value = 1 / (armonico * armonico);
      tono.connect(nivel).connect(volumen);
      tono.start(ahora);
      tono.stop(ahora + 1.5);
    }
  }

  return (
    <div className="sx-piano" role="group" aria-label="Piano de una octava">
      {NOTAS.map(([nombre, frecuencia], i) => (
        <button key={nombre} type="button" aria-label={nombre} data-sharp={[0, 1, 3, 4, 5].includes(i)} onClick={() => tocar(frecuencia)} />
      ))}
    </div>
  );
}
