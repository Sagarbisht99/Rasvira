"use client";

import { useState } from "react";
import Link from "next/link";
import { MYTH_BUSTERS } from "@/lib/site-data";
import { ArrowUpRight, RepeatIcon, SparkleIcon } from "./ui";

export function MythCards() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  const toggle = (index: number) =>
    setFlipped((previous) => ({ ...previous, [index]: !previous[index] }));

  return (
    <div className="myth-grid">
      {MYTH_BUSTERS.map((item, index) => {
        const isFlipped = Boolean(flipped[index]);
        return (
          <div
            key={item.myth}
            className={`myth-card ${isFlipped ? "is-flipped" : ""}`}
          >
            <div className="myth-inner">
              <div className="myth-face myth-front" aria-hidden={isFlipped}>
                <span className="myth-label">
                  <SparkleIcon aria-hidden="true" />
                  Myth
                </span>
                <p className="myth-quote">&ldquo;{item.myth}&rdquo;</p>
                <button
                  type="button"
                  className="myth-flip"
                  onClick={() => toggle(index)}
                  tabIndex={isFlipped ? -1 : 0}
                >
                  Reveal the truth
                  <RepeatIcon aria-hidden="true" />
                </button>
              </div>

              <div className="myth-face myth-back" aria-hidden={!isFlipped}>
                <span className="myth-label myth-label-back">
                  <SparkleIcon aria-hidden="true" />
                  Actually&hellip;
                </span>
                <h3>{item.truthTitle}</h3>
                <p>{item.truth}</p>
                <div className="myth-back-actions">
                  <Link
                    href={item.href}
                    tabIndex={isFlipped ? 0 : -1}
                    className="myth-link"
                  >
                    {item.linkLabel}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="myth-flip myth-flip-back"
                    onClick={() => toggle(index)}
                    tabIndex={isFlipped ? 0 : -1}
                  >
                    Flip back
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
