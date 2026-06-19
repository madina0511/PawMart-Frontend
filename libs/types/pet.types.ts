export enum PetSpecies {
  DOG = "DOG",
  CAT = "CAT",
  BIRD = "BIRD",
  FISH = "FISH",
  RABBIT = "RABBIT",
  OTHER = "OTHER",
}

export enum PetStatus {
  AVAILABLE = "AVAILABLE",
  SOLD = "SOLD",
  RESERVED = "RESERVED",
}

export interface IPet {
  _id: string;
  name: string;
  species: PetSpecies;
  breed?: string;
  age?: number;
  weight?: number;
  price: number;
  images: string[];
  description?: string;
  status: PetStatus;
  color?: string;
  vaccinated?: boolean;
  neutered?: boolean;
}

export interface IPetsData {
  pets: IPet[];
}
