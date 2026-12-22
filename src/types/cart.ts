export type VariantSelection = Record<string, string>;


export interface CartItem {
  /** Unique line id: product id + selected variant options */
  lineId: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  price: number;
  quantity: number;
  /** Maximum purchasable quantity (stock) */
  maxQuantity: number;
  variant?: VariantSelection;
}

export interface AddToCartInput {
  productId: string;
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  price: number;
  maxQuantity: number;
  quantity?: number;
  variant?: VariantSelection;
}
