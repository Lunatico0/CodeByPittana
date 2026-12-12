"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { swipeDelta, wrapIndex } from "@lib/carousel";

export interface CarouselImage {
  src: string;
  alt: string;
}

/**
 * Carrusel de imágenes: flechas, puntos, swipe en celular y teclado (izquierda/derecha).
 * Con una sola imagen no muestra controles.
 */
export default function Carousel({ images, label }: { images: CarouselImage[]; label: string }) {
  const t = useTranslations("projects.ui.carousel");
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;
  if (count === 0) return null;

  const go = (delta: number) => setIndex((i) => wrapIndex(i, delta, count));

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = swipeDelta(touchStartX.current, e.changedTouches[0].clientX);
    touchStartX.current = null;
    if (delta !== 0) go(delta);
  };

  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white text-2xl leading-none hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors";

  return (
    <div
      role="region"
      aria-roledescription={t("region")}
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative w-full mt-4 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div
        className="relative overflow-hidden rounded-xl touch-pan-y"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <div
              key={img.src}
              role="group"
              aria-roledescription={t("slide")}
              aria-label={t("slideOf", { index: i + 1, count })}
              aria-hidden={i !== index}
              className="relative w-full shrink-0 aspect-[1400/805] bg-black/40"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                // Se sirve el archivo tal cual (2800 px): el optimizador de Next lo bajaría de resolución y recomprimiría el texto de la UI.
                unoptimized
                sizes="(min-width: 1280px) 1264px, 100vw"
                priority={i === 0}
                draggable={false}
                className="object-contain select-none"
              />
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <>
          <button type="button" aria-label={t("previous")} onClick={() => go(-1)} className={`${arrow} left-2`}>
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" aria-label={t("next")} onClick={() => go(1)} className={`${arrow} right-2`}>
            <span aria-hidden="true">›</span>
          </button>
          <div className="mt-3 flex justify-center gap-2" role="group" aria-label={t("choose")}>
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                aria-label={t("goTo", { index: i + 1 })}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  i === index ? "w-6 bg-accent" : "w-2.5 bg-text/30 hover:bg-text/60"
                }`}
              />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {t("status", { index: index + 1, count, alt: images[index].alt })}
          </p>
        </>
      )}
    </div>
  );
}
