"use client";

import Doodle from "@/components/Doodle";
import { useI18n } from "@/lib/i18n";

export default function Tagline() {
  const { t } = useI18n();
  return (
    <div className="animate-fade-up relative mb-5" style={{ animationDelay: "0.15s" }}>
      <p className="max-w-xl text-balance text-center font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        <span className="block">{t.tagline1}</span>
        <span className="mt-1 block whitespace-nowrap font-serif text-[clamp(1.35rem,5.6vw,2.6rem)] font-normal italic leading-[1.15] text-lime">
          {t.tagline2}
        </span>
      </p>
      <Doodle
        src="/svg/svgObjBubble.svg"
        className="-left-20 -top-6 hidden w-16 sm:block"
        duration={6}
      />
    </div>
  );
}
