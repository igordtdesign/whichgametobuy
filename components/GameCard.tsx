"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { useI18n } from "@/lib/i18n";

export interface RecommendedGame {
  appid: number;
  name: string;
  tags: string[];
  reviewPct: number;
  reviewCount: number;
  reason: string;
  coverUrl: string;
  steamUrl: string;
}

/** Respeita quem prefere menos movimento (desliga o tilt). */
function usePrefersReducedMotion() {
  const ref = useRef(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    ref.current = m.matches;
    const on = () => (ref.current = m.matches);
    m.addEventListener?.("change", on);
    return () => m.removeEventListener?.("change", on);
  }, []);
  return ref;
}

export default function GameCard({
  game,
  onExpand,
}: {
  game: RecommendedGame;
  onExpand: () => void;
}) {
  const { t } = useI18n();
  const cardRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  // Tilt 3D que segue o cursor; mexe no DOM direto pra não re-renderizar a cada
  // movimento do mouse.
  const handleMove = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (reduced.current || !el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transitionDuration = "90ms";
    el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-4px) scale(1.012)`;
  };
  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transitionDuration = "450ms";
    el.style.transform = "";
  };

  // O card inteiro expande o XAI; só o link da Steam interrompe a propagação
  return (
    <article
      ref={cardRef}
      onClick={onExpand}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="card-tilt group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface-2 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:border-moss/60 hover:shadow-[0_22px_48px_-22px_rgba(0,0,0,0.85)]"
    >
      <div className="relative aspect-[460/215] shrink-0 overflow-hidden">
        <Image
          src={game.coverUrl}
          alt={game.name}
          fill
          sizes="(max-width: 640px) 100vw, 240px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          unoptimized
        />
        <span
          className="absolute right-1.5 top-1.5 rounded-full bg-bg/80 px-2 py-0.5 text-[11px] font-bold text-ink backdrop-blur-sm"
          title={`${t.reviewLabel(game.reviewPct)} · ${t.reviews(game.reviewPct)}`}
        >
          <span className="text-moss">★</span> {game.reviewPct}%
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-3.5">
        <div>
          <h3
            className="line-clamp-1 font-display text-[15px] font-bold leading-snug"
            title={game.name}
          >
            {game.name}
          </h3>
          <p className="mt-0.5 text-[11px] font-semibold text-ink-faint">
            {t.reviewLabel(game.reviewPct)}
          </p>
        </div>

        <button
          type="button"
          onClick={onExpand}
          className="group/why -ml-0.5 inline-flex w-fit items-center gap-1.5 text-left text-xs font-semibold text-moss transition-colors hover:text-lime"
        >
          {t.whyThis}
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover/why:-translate-y-0.5 group-hover/why:translate-x-0.5"
          >
            <path
              d="M6 1h3v3M9 1L5.5 4.5M4 9H1V6M1 9l3.5-3.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <a
          href={game.steamUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
            track("steam_link_clicked", { appid: game.appid, name: game.name });
          }}
          className="btn-sheen group/steam mt-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-xs font-bold text-bg transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-lime-deep active:scale-95"
        >
          {t.viewOnSteam}
          <svg
            width="10"
            height="10"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            className="transition-transform duration-300 ease-out group-hover/steam:-translate-y-0.5 group-hover/steam:translate-x-0.5"
          >
            <path
              d="M2 10L10 2M10 2H4M10 2V8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </article>
  );
}
