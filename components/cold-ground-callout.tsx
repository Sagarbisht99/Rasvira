import Link from "next/link";
import { ArrowRight } from "./ui";

export function ColdGroundCallout() {
  return (
    <section className="cold-band" aria-labelledby="cold-heading">
      <div className="container-r">
        <div className="cold-card" data-reveal>
          <div className="cold-copy">
            <h2 id="cold-heading">
              Cold-ground, so the oils stay in the spice
            </h2>
            <p>
              Most mills heat the spice and burn off what you actually taste.
              Rasvira grinds cool, then zip-locks within the same week, which is
              why the jar still smells loud in month three.
            </p>
            <Link href="/about#method" className="cold-link">
              See how we grind
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="cold-stats">
            <div className="cold-stat">
              <strong>Same week</strong>
              <span>Ground to packed</span>
            </div>
            <div className="cold-stat">
              <strong>Zip-lock</strong>
              <span>Every pouch</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
