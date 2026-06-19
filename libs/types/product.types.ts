export enum ProductCategory {
  FOOD = "FOOD",
  TOY = "TOY",
  CARE = "CARE",
  MEDICINE = "MEDICINE",
  ACCESSORY = "ACCESSORY",
}

export enum PetType {
  DOG = "DOG",
  CAT = "CAT",
  FISH = "FISH",
  BIRD = "BIRD",
  OTHER = "OTHER",
}

export interface IProduct {
  _id: string;
  name: string;
  description: string;
  category: ProductCategory;
  petType: PetType[];
  price: number;
  stock: number;
  images: string[];
  brand?: string;
  tags: string[];
  rating: number;
  reviewCount: number;
}

export interface IProductsData {
  products: IProduct[];
}
