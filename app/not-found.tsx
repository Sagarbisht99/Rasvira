import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BagIcon,
  BookOpenIcon,
  LeafSprig,
  MandalaCorner,
  PotIcon,
  SparkleIcon,
} from "@/components/ui";

export default function NotFound() {
  return (
    <section className="notfound" aria-labelledby="notfound-heading">
      <MandalaCorner className="notfound-mandala" />
      <div className="notfound-glow" aria-hidden="true" />

      <div className="container-r notfound-grid">
        <div className="notfound-copy" data-reveal>
          <p className="eyebrow">
            <SparkleIcon className="eyebrow-icon" />
            Error 404 · Page not on the shelf
          </p>
          <p className="notfound-code" aria-hidden="true">
            404
          </p>
          <h1 id="notfound-heading" className="notfound-title">
            This shelf is <em>empty.</em>
          </h1>
          <p className="notfound-lede">
            The page you were looking for has moved, been renamed, or never
            made it out of the kitchen. Let&apos;s get you back to something
            fragrant.
          </p>

          <div className="notfound-actions">
            <Link href="/" className="btn btn-primary btn-lg">
              Back to home
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
            <Link href="/collections/shop-all" className="btn btn-outline btn-lg">
              See full range
              <BagIcon className="btn-icon" />
            </Link>
          </div>

          <nav className="notfound-links" aria-label="Helpful places to go next">
            <Link href="/collections/shop-all" className="notfound-link">
              <span className="notfound-link-icon" aria-hidden="true">
                <BagIcon />
              </span>
              <span>
                <strong>The full wholesale range</strong>
                <small>Whole spices, masalas, blends &amp; more</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/journal" className="notfound-link">
              <span className="notfound-link-icon" aria-hidden="true">
                <BookOpenIcon />
              </span>
              <span>
                <strong>The Rasvira Journal</strong>
                <small>Spice guides, recipes &amp; kitchen wisdom</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/rituals" className="notfound-link">
              <span className="notfound-link-icon" aria-hidden="true">
                <PotIcon />
              </span>
              <span>
                <strong>Rasvira Rituals</strong>
                <small>Five-minute cups for slow moments</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </nav>
        </div>

        <div className="notfound-art" data-reveal>
          <div className="notfound-frame">
            <Image
              src="/images/spice-ground.jpg"
              alt="Spoons of colourful stone-ground Indian spices beside whole coriander seeds"
              fill
              priority
              sizes="(max-width: 899px) 90vw, 40vw"
              className="object-cover"
            />
            <div className="notfound-frame-shade" aria-hidden="true" />
            <span className="notfound-stamp">
              <SparkleIcon aria-hidden="true" />
              Wrong turn. Right kitchen.
            </span>
          </div>
          <LeafSprig className="notfound-sprig" />
        </div>
      </div>
    </section>
  );
}
