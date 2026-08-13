export type UseCase = "home" | "professional" | "both";
export type LightControl = "blackout" | "light-filtering" | "sheer" | "solar" | "adjustable";
export type PrivacyLevel = "high" | "medium" | "low";
export type IndoorOutdoor = "indoor" | "outdoor" | "both";

export type Collection = {
  handle: string;
  title: string;
  description: string;
  bay: string;
};

export type Faq = { q: string; a: string };

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  collection: string;
  price: number;
  compareAtPrice: number | null;
  currency: string;
  sku: string;
  brand: string;
  productType: string;
  material: string;
  color: string;
  lightControl: LightControl;
  privacy: PrivacyLevel;
  insulation: boolean;
  blackout: boolean;
  motorized: boolean;
  motorizationAvailable: boolean;
  indoorOutdoor: IndoorOutdoor;
  useCase: UseCase;
  mountType: string;
  madeToMeasure: boolean;
  audiences: string[];
  applications: string[];
  intendedUsers: string[];
  benefits: string[];
  included: string[];
  installation: string;
  shipping: string;
  replacementParts: string;
  highlight: string;
  leadTime: string;
  dimensions: string;
  baseWidth: number;
  baseHeight: number;
  pricePerSqFt: number;
  fabrics: string[];
  opennessOptions: string[];
  controlMethods: string[];
  quoteOnly: boolean;
  inStock: boolean;
  featured: boolean;
  trending?: boolean;
  financing: boolean;
  monthly: number;
  warrantyYears: number;
  reviewsPlaceholder?: string;
  tags: string[];
  image: string;
  complementaryTags: string[];
  faqs: Faq[];
};

export type CartConfig = {
  width?: number;
  height?: number;
  fabric?: string;
  mount?: string;
  motorized?: boolean;
  control?: string;
  unitPrice?: number;
};

export type CartLine = {
  handle: string;
  quantity: number;
  config?: CartConfig;
};

export type Catalog = {
  brand: string;
  generatedAt?: string;
  collections: Collection[];
  products: Product[];
};

export type PackageDeal = {
  slug: string;
  title: string;
  audience: string;
  summary: string;
  price: number;
  includes: string[];
  productHandles: string[];
  image: string;
};

export type ProjectStory = {
  slug: string;
  title: string;
  category: string;
  dek: string;
  image: string;
  body: string;
};

export type Guide = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  readMinutes: number;
  sections: { heading: string; body: string }[];
};
