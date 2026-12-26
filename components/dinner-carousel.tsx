"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { DinnerPick } from "@/lib/site-data";
import { ChevronLeftIcon, ChevronRightIcon } from "./ui";

type DinnerCarouselProps = {
  items: DinnerPick[];
};

export function DinnerCarousel({ items }: DinnerCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const cards = Array.from(
      viewport.querySelectorAll<HTMLElement>(".dinner-card"),
    );
    if (!cards.length) return;

    const viewportLeft = viewport.getBoundingClientRect().left;
    let nearest = 0;
    let closest = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - viewportLeft);
      if (distance < closest) {
        closest = distance;
        nearest = index;
      }
    });

    setCurrent(nearest);
    setAtStart(viewport.scrollLeft <= 4);
    setAtEnd(
      viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 4,
    );
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };

    sync();
    viewport.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const nudge = (direction: 1 | -1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const cards = viewport.querySelectorAll<HTMLElement>(".dinner-card");
    if (cards.length < 2) return;

    const step =
      cards[1].getBoundingClientRect().left -
      cards[0].getBoundingClientRect().left;

    viewport.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section className="dinner-band" id="dinner" aria-labelledby="cook-heading">
      <div className="container-r dinner-inner">
        <div className="dinner-head" data-reveal>
          <p className="dinner-eyebrow">Cooking something specific</p>
          <h2 id="cook-heading" className="dinner-title">
            Shop by what&apos;s for <span className="dinner-accent">dinner.</span>
          </h2>
          <p className="dinner-sub">
            Pick a dish. We&apos;ll show the products your customers need for it.
          </p>
        </div>

        <div
          ref={viewportRef}
          className="dinner-viewport"
          role="region"
          aria-label="Dinner ideas carousel"
          data-reveal
        >
          <div className="dinner-track">
            {items.map((item) => (
              <Link key={item.title} href={item.href} className="dinner-card">
                <span className="dinner-media">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 639px) 68vw, (max-width: 1023px) 32vw, 24vw"
                    className="object-cover"
                  />
                </span>
                <h3>{item.title}</h3>
                <p className="dinner-tags">{item.tags.join(" · ")}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="dinner-controls">
          <p className="dinner-count" aria-live="polite">
            <strong>{current + 1}</strong>
            <span>/ {items.length}</span>
          </p>
          <div className="dinner-arrows">
            <button
              type="button"
              className="dinner-arrow"
              onClick={() => nudge(-1)}
              disabled={atStart}
              aria-label="Show previous dinner idea"
            >
              <ChevronLeftIcon aria-hidden="true" />
            </button>
            <button
              type="button"
              className="dinner-arrow"
              onClick={() => nudge(1)}
              disabled={atEnd}
              aria-label="Show next dinner idea"
            >
              <ChevronRightIcon aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
