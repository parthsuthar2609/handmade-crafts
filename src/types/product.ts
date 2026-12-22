export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductVariantGroup {
  /** Display name, e.g. "Size" or "Finish" */
  name: string;
  options: string[];
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location?: string;
  rating: number;
  title: string;
  body: string;
  /** ISO date string */
  date: string;
}

export interface Artisan {
  name: string;
  location: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  /** Selling price in the store currency */
  price: number;
  /** Original price; when set and higher than `price`, the product is shown as discounted */
  compareAtPrice?: number;
  /** Category slug — see data/categories.ts */
  category: string;
  productType: string;
  materials: string[];
  images: ProductImage[];
  variants?: ProductVariantGroup[];
  stock: number;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  /** Higher = more popular; used for "Popularity" sorting */
  popularity: number;
  rating: number;
  reviewCount: number;
  /** ISO date string; used for "Newest" sorting */
  createdAt: string;
  specifications: ProductSpecification[];
  artisan: Artisan;
  handmadeDetails: string[];
  reviews?: ProductReview[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: ProductImage;
  subcategories: { value: string; label: string }[];
}
