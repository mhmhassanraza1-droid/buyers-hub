export type OfferType = "code" | "deal";

export type Offer = {
  id: string;
  type: OfferType;
  title: string;
  code: string;
  endsInDays: number;
  views: number;
  verified: boolean;
  topDeal?: boolean;
};

export type Store = {
  slug: string;
  name: string;
  category: string;
  color: string;
  accent: string;
  blurb: string;
  featured?: boolean;
  offers: Offer[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  tone: string;
  body: string[];
};

export type Category = {
  slug: string;
  name: string;
};

export type Deal = {
  title: string;
  salePrice: string;
  regularPrice: string;
  sale?: string;
  href: string;
  tone: string;
  label: string;
};
