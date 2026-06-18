export interface Property {
  id: string;
  title: string;
  address: string;
  neighborhood: string;
  price: number;
  priceLabel: string;
  type: "sale" | "rent";
  status: "available" | "new" | "sold";
  beds: number;
  baths: number;
  sqft: number;
  featured: boolean;
  image: string;
  description: string;
  features: string[];
}
