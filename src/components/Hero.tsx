"use client";

import Link from "next/link";
import type { Profile } from "@/content/profile";
import { site } from "@/content/site";
import { useFigures } from "@/lib/figures/useFigures";

export function Hero({ intro, about, figureNames, otherLocale }: Profile) {
  const { canvasRef, figure, caughtAt, handle, trigger } = useFigures();

  return (
    <header>
      <div className="flex items-start justify-between">
        <div
          aria-hidden="true"
          className="needs-script relative size-24 cursor-grab touch-pan-y active:cursor-grabbing"
          {...handle}
        >
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-56 max-w-none -translate-1/2 mask-radial-from-80% mask-radial-to-100% mask-radial-closest-side"
          />
        </div>
        <Link
          href={otherLocale.path}
          hrefLang={otherLocale.lang}
          lang={otherLocale.lang}
          className="text-sm text-soft transition-colors hover:text-ink"
        >
          {otherLocale.label}
        </Link>
      </div>

      <h1 className="mt-7 text-xl font-medium tracking-[-0.01em]">{site.name}</h1>
      <p className="mt-2 leading-[1.65] text-pretty text-soft">
        {intro.start}
        <button type="button" className="dotted text-ink" {...trigger}>
          {intro.trigger}
        </button>
        {intro.end}
      </p>
      <p className="mt-3 leading-[1.65] text-pretty text-soft">{about}</p>
      {caughtAt && (
        <span
          key={`${caughtAt.x},${caughtAt.y}`}
          aria-hidden="true"
          className="score pointer-events-none fixed z-10 text-xl font-medium tabular-nums"
          style={{ left: caughtAt.x, top: caughtAt.y }}
        >
          +150
        </span>
      )}
      <p role="status" className="sr-only">
        {figure && figureNames[figure]}
      </p>
    </header>
  );
}
