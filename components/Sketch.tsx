/**
 * Vocabulário "feito à mão": filtros de line-boil, um sublinhado que se
 * desenha sozinho e um loader de rabisco a lápis. Tudo SVG, leve e respeitando
 * prefers-reduced-motion (as classes vêm de globals.css).
 */

/** Filtros de deslocamento pro tremor de traço. Renderizar UMA vez na página. */
export function SketchDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
    >
      <defs>
        {[0, 1, 2].map((i) => (
          <filter key={i} id={`sketch-boil-${i}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018"
              numOctaves={2}
              seed={i * 7 + 1}
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={2.4} />
          </filter>
        ))}
      </defs>
    </svg>
  );
}

/** Rabisco a lápis que desenha e apaga em loop — usado enquanto busca. */
export function SketchLoader({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 42 24"
      fill="none"
      className={className}
      width={34}
      height={20}
    >
      <path
        d="M3 14c4-9 10-9 13-2 2 6 8 6 10 0 3-8 9-6 12 2"
        pathLength={1}
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sketch-scribble"
      />
    </svg>
  );
}
