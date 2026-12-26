import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductDetail } from "@/components/product-detail";
import {
  collectionSlugLabel,
  getProduct,
  getRelatedProducts,
  products,
} from "@/lib/catalog-data";

type ProductRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.short,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} · Rasvira`,
      description: product.short,
      type: "website",
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({ params }: ProductRouteProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const collectionTitle = collectionSlugLabel(product.collection);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.short,
    image: [`https://rasvira.in${product.image}`],
    sku: product.id,
    brand: { "@type": "Brand", name: "Rasvira" },
    category: collectionTitle,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `https://rasvira.in/products/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pdp-crumbs">
        <div className="container-r">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Range", href: "/collections/shop-all" },
              {
                label: collectionTitle,
                href: `/collections/${product.collection}`,
              },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <ProductDetail key={product.id} product={product} related={related} />
    </>
  );
}
