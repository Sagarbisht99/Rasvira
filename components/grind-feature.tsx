"use client";

import { useState } from "react";
import Image from "next/image";
import { FlameIcon, LeafIcon, ShieldCheckIcon } from "./ui";

type GrindTab = {
  id: string;
  tab: string;
  kicker: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  stat: string;
  statLabel: string;
};

const TABS: GrindTab[] = [
  {
    id: "grind",
    tab: "The grind",
    kicker: "01 · Low-temperature chakki",
    title: "No heat. No hurry.",
    text: "A fast mill gets hot enough to cook off the oils that carry aroma. Our stone chakki turns slowly and stays cool, so the essential oils stay in the powder — and every spoon is as fragrant as the day it was ground.",
    image: "/images/rasvira-method-spices.jpg",
    imageAlt:
      "Spoons of colourful Indian spices with cinnamon, chilli, garlic and herbs on a dark stone surface",
    stat: "≤ 40°C",
    statLabel: "grinding temperature",
  },
  {
    id: "rest",
    tab: "The rest",
    kicker: "02 · Rested overnight",
    title: "A night to settle.",
    text: "After grinding, our signature blends rest overnight. The flavours settle, the raw edges soften and the masala tastes round and deep from the very first pinch — never sharp or dusty.",
    image: "/images/rasvira-method-spices.jpg",
    imageAlt:
      "Spoons of colourful Indian spices with cinnamon, chilli, garlic and herbs on a dark stone surface",
    stat: "12 hrs",
    statLabel: "rest for every signature blend",
  },
  {
    id: "taste",
    tab: "The taste",
    kicker: "03 · Tasted before packing",
    title: "One spoon decides.",
    text: "No batch gets a label until one of us has tasted it against Nani's ledger. If it isn't fragrant enough, it goes back to the kadhai — not out the door.",
    image: "/images/rasvira-method-spices.jpg",
    imageAlt:
      "Spoons of colourful Indian spices with cinnamon, chilli, garlic and herbs on a dark stone surface",
    stat: "100%",
    statLabel: "of batches tasted before sealing",
  },
];

const TAB_ICONS = [LeafIcon, FlameIcon, ShieldCheckIcon];

export function GrindFeature() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const active = TABS.find((tab) => tab.id === activeId) ?? TABS[0];
  const ActiveIcon =
    TAB_ICONS[TABS.findIndex((tab) => tab.id === active.id)] ?? LeafIcon;

  return (
    <section
      className="grind-band"
      id="method"
      aria-labelledby="grind-heading"
    >
      <div className="container-r grind-grid">
        <div className="grind-copy" data-reveal>
          <p className="eyebrow">The Rasvira method</p>
          <h2 id="grind-heading" className="section-title">
            Slow is the <em>secret.</em>
          </h2>
          <p className="section-sub">
            Three rules we do not bend, because a spice ground in a hurry
            tastes like one.
          </p>

          <div className="grind-tabs" role="tablist" aria-label="Our grinding steps">
            {TABS.map((tab) => {
              const isActive = tab.id === active.id;
              const Icon = TAB_ICONS[TABS.indexOf(tab)] ?? LeafIcon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`grind-tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`grind-panel-${tab.id}`}
                  className={`grind-tab ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveId(tab.id)}
                >
                  <Icon aria-hidden="true" />
                  {tab.tab}
                </button>
              );
            })}
          </div>

          <div
            className="grind-detail"
            key={active.id}
            id={`grind-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`grind-tab-${active.id}`}
          >
            <span className="grind-kicker">{active.kicker}</span>
            <h3>{active.title}</h3>
            <p>{active.text}</p>
          </div>
        </div>

        <div className="grind-art" data-reveal>
          <div className="grind-frame">
            <Image
              key={active.image}
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 899px) 92vw, 44vw"
              className="grind-img object-cover"
            />
            <div className="grind-shade" aria-hidden="true" />
          </div>

          <div className="grind-stat" key={`stat-${active.id}`}>
            <span className="grind-stat-icon" aria-hidden="true">
              <ActiveIcon />
            </span>
            <span>
              <strong>{active.stat}</strong>
              <small>{active.statLabel}</small>
            </span>
          </div>

          <span className="grind-note">
            <span className="grind-note-dot" aria-hidden="true" />
            Ground, rested &amp; packed in Jaipur
          </span>
        </div>
      </div>
    </section>
  );
}
