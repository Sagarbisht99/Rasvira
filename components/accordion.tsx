"use client";

import { useState, type ReactNode } from "react";

export type AccordionItem = {
  id: string;
  title: string;
  meta?: string;
  content: ReactNode;
  icon?: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  allowCollapse?: boolean;
  className?: string;
};

export function Accordion({
  items,
  defaultOpenId,
  allowCollapse = true,
  className = "",
}: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenId !== undefined ? defaultOpenId : (items[0]?.id ?? null),
  );

  return (
    <div className={`accordion ${className}`}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `acc-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`acc-item ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              className="acc-trigger"
              onClick={() =>
                setOpenId((current) => {
                  if (current === item.id) return allowCollapse ? null : item.id;
                  return item.id;
                })
              }
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="acc-icon" aria-hidden="true">
                {item.icon ?? <span>{String(index + 1).padStart(2, "0")}</span>}
              </span>
              <span className="acc-heading">
                <span className="acc-title">{item.title}</span>
                {item.meta ? <span className="acc-tag">{item.meta}</span> : null}
              </span>
              <span className="acc-toggle" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </span>
            </button>

            <div id={panelId} className="acc-panel" aria-hidden={!isOpen}>
              <div className="acc-panel-inner">
                <div className="acc-content">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
