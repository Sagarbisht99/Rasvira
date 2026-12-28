import type { Product } from "./catalog-data";

export type CartProduct = {
  id: string;
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  weight: string;
  meta?: string;
  price?: number;
  mrp?: number;
};

export type CartItem = CartProduct & {
  quantity: number;
};

export function toCartProduct(product: Product): CartProduct {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    imageAlt: product.imageAlt,
    weight: product.weight,
    meta: product.meta,
    price: product.price,
    mrp: product.mrp,
  };
}

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + (item.price ?? 0) * item.quantity,
    0,
  );
}
