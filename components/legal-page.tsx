import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, MandalaCorner, SparkleIcon } from "./ui";
import { Breadcrumbs } from "./breadcrumbs";

export type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  titleEm: string;
  intro: string;
  updated: string;
  crumb: string;
  sections: LegalSection[];
};

export function LegalPage({
  eyebrow,
  title,
  titleEm,
  intro,
  updated,
  crumb,
  sections,
}: LegalPageProps) {
  return (
    <article className="legal-page">
      <header className="legal-hero">
        <MandalaCorner className="legal-hero-mandala" />
        <div className="container-r">
          <div className="crumbs-standalone"><Breadcrumbs items={[{ label: "Home", href: "/" }, { label: crumb }]} /></div>
          <div className="legal-hero-inner" data-reveal>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              {eyebrow}
            </p>
            <h1 className="legal-title">
              {title} <em>{titleEm}</em>
            </h1>
            <p className="legal-lede">{intro}</p>
            <p className="legal-updated">Last updated: {updated}</p>
          </div>
        </div>
      </header>

      <div className="container-r legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <h2>On this page</h2>
          <ol>
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
          <Link href="/contact#write" className="legal-toc-link">
            Questions? Contact us
            <ArrowRight aria-hidden="true" />
          </Link>
        </aside>

        <div className="legal-content">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="legal-section">
              <h2>{section.title}</h2>
              {section.content}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
