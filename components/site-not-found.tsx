import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BagIcon,
  BookOpenIcon,
  LeafSprig,
  MandalaCorner,
  SparkleIcon,
} from "@/components/ui";

export function SiteNotFound() {
  return (
    <section className="notfound" aria-labelledby="notfound-heading">
      <MandalaCorner className="notfound-mandala" />
      <div className="notfound-glow" aria-hidden="true" />

      <div className="container-r notfound-grid">
        <div className="notfound-copy" data-reveal>
          <p className="eyebrow">
            <SparkleIcon className="eyebrow-icon" />
            Error 404 · Page not found
          </p>
          <p className="notfound-code" aria-hidden="true">
            404
          </p>
          <h1 id="notfound-heading" className="notfound-title">
            This page is <em>missing.</em>
          </h1>
          <p className="notfound-lede">
            The page you were looking for has moved, been renamed, or never
            left the kitchen. Let&apos;s take you back to our products.
          </p>

          <div className="notfound-actions">
            <Link href="/" className="btn btn-primary btn-lg">
              Back to home
              <ArrowRight className="btn-icon arrow-icon" />
            </Link>
            <Link href="/collections/shop-all" className="btn btn-outline btn-lg">
              See all products
              <BagIcon className="btn-icon" />
            </Link>
          </div>

          <nav className="notfound-links" aria-label="Helpful places to go next">
            <Link href="/collections/shop-all" className="notfound-link">
              <span className="notfound-link-icon" aria-hidden="true">
                <BagIcon />
              </span>
              <span>
                <strong>All our bulk products</strong>
                <small>Whole spices, masalas, mixes &amp; more</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/journal" className="notfound-link">
              <span className="notfound-link-icon" aria-hidden="true">
                <BookOpenIcon />
              </span>
              <span>
                <strong>The Rasvira Blog</strong>
                <small>Spice tips, recipes &amp; kitchen ideas</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>

          </nav>
        </div>

        <div className="notfound-art" data-reveal>
          <div className="notfound-frame">
            <Image
              src="/images/spice-ground.jpg"
              alt="Spoons of colourful ground Indian spices next to whole coriander seeds"
              fill
              priority
              sizes="(max-width: 899px) 90vw, 40vw"
              className="object-cover"
            />
            <div className="notfound-frame-shade" aria-hidden="true" />
            <span className="notfound-stamp">
              <SparkleIcon aria-hidden="true" />
              Wrong page. Right place.
            </span>
          </div>
          <LeafSprig className="notfound-sprig" />
        </div>
      </div>
    </section>
  );
}
