"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export interface HeroSlideContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  imageAlt: string;
}

const AUTOPLAY_MS = 6500;

export function HeroSlider({ slides, locale }: { slides: HeroSlideContent[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isRtl = locale === "ar";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reducedMotion, slides.length]);

  const goTo = useCallback((index: number) => {
    setActive(((index % slides.length) + slides.length) % slides.length);
  }, [slides.length]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || e.pointerType !== "mouse") return;
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ rx: py * -10, ry: px * 10 });
    },
    [reducedMotion]
  );

  const resetTilt = useCallback(() => setTilt({ rx: 0, ry: 0 }), []);

  return (
    <section
      className="relative overflow-hidden bg-(--color-olive) text-(--color-ivory)"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      {/* ambient background texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, var(--color-terracotta) 0%, transparent 45%), radial-gradient(circle at 85% 75%, var(--color-sand) 0%, transparent 40%)",
        }}
      />

      <div className="container-site relative z-10 py-16 md:py-24" style={{ perspective: "1600px" }}>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          {/* Text content — crossfades per slide */}
          <div className="relative min-h-[260px] md:min-h-[320px]">
            {slides.map((slide, i) => (
              <div
                key={slide.href}
                className="absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-out"
                style={{
                  opacity: i === active ? 1 : 0,
                  transform:
                    i === active
                      ? "translateX(0)"
                      : `translateX(${(i < active ? -1 : 1) * (isRtl ? -24 : 24)}px)`,
                  pointerEvents: i === active ? "auto" : "none",
                }}
                aria-hidden={i !== active}
              >
                <p className="text-sm font-medium uppercase tracking-widest text-(--color-sand)">
                  {slide.eyebrow}
                </p>
                {i === 0 ? (
                  <h1 className="mt-4 text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-[1.08]">
                    {slide.title}
                  </h1>
                ) : (
                  <h2 className="mt-4 text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-[1.08]">
                    {slide.title}
                  </h2>
                )}
                <p className="mt-5 max-w-xl text-lg text-(--color-sand)">{slide.subtitle}</p>
                <div className="mt-8">
                  <Link
                    href={slide.href}
                    className="inline-flex items-center gap-2 rounded-full bg-(--color-terracotta) px-6 py-3 text-sm font-medium text-(--color-ivory) transition-colors hover:bg-(--color-terracotta-dark)"
                  >
                    {slide.cta}
                    {isRtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* 3D image stage */}
          <div
            className="relative mx-auto aspect-square w-full max-w-md"
            style={{ transformStyle: "preserve-3d" }}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
          >
            {/* soft floor shadow for depth */}
            <div
              aria-hidden
              className="absolute -bottom-6 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-full bg-black/30 blur-2xl"
            />

            {slides.map((slide, i) => {
              const isActive = i === active;
              const offset = i - active;
              return (
                <div
                  key={slide.href}
                  className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-(--color-ivory)/10 transition-all duration-700 ease-out"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive
                      ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1)`
                      : `rotateY(${offset > 0 ? 35 : -35}deg) scale(0.85) translateZ(-120px)`,
                    transformStyle: "preserve-3d",
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                  aria-hidden={!isActive}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 40vw, 90vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-6 md:mt-14">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-(--color-ivory)/30 text-(--color-ivory) transition-colors hover:bg-(--color-ivory)/10"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
            {slides.map((slide, i) => (
              <button
                key={slide.href}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Go to slide ${i + 1}: ${slide.title}`}
                onClick={() => goTo(i)}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: i === active ? "2rem" : "0.5rem",
                  backgroundColor: i === active ? "var(--color-terracotta)" : "color-mix(in srgb, var(--color-ivory) 35%, transparent)",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-(--color-ivory)/30 text-(--color-ivory) transition-colors hover:bg-(--color-ivory)/10"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
