export interface Book {
  id: string;
  title: string;
  author?: string;
  category: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  soldCount: string;
  coverGradient: string;
  spineColor: string;
  tag?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  category: string;
  imageBg: string;
  snippet: string;
}

export interface FeatureItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}
