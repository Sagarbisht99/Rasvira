import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductDetail } from "@/components/product-detail";
import { products as seedProducts } from "@/lib/catalog-data";
import {
  findCollection,
  findProduct,
  getCollections,
  getProducts,
  pickRelatedProducts,
} from "@/lib/content";

type ProductRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return seedProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(await getProducts(), slug);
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
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections(),
  ]);
  const product = findProduct(products, slug);
  if (!product) notFound();

  const related = pickRelatedProducts(products, product, 4);
  const collectionTitle =
    findCollection(collections, product.collection)?.title ?? "Rasvira";

  const offers = product.price
    ? {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/products/${product.slug}`,
      }
    : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.short,
    image: [product.image.startsWith('http') ? product.image : `${SITE_URL}${product.image}`],
    sku: product.id,
    brand: { "@type": "Brand", name: "Rasvira" },
    category: collectionTitle,
    ...(offers ? { offers } : {}),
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
              { label: "Products", href: "/collections/shop-all" },
              {
                label: collectionTitle,
                href: `/collections/${product.collection}`,
              },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <ProductDetail
        key={product.id}
        product={product}
        related={related}
        collectionTitle={collectionTitle}
      />
    </>
  );
}
