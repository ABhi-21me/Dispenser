
export interface Beverage {
  id: string;
  name: string;
  category: string;
  description: string;
  abv: string;
  temp: string;
  image: string;
  tags: string[];
  type: string;
  price: number;
  estimatedPour: string;
  pressure: string;
}

export interface VolumeOption {
  id: string;
  label: string;
  volume: number;
  unitPrice: number;
  tagline: string;
  image: string;
  isRecommended?: boolean;
}

export enum CollectionTab {
  ALL = 'All Collections',
  SINGLE_MALT = 'Single Malt',
  ARTISAN_ALES = 'Artisan Ales',
  HOUSE_BOTANICAL = 'House Botanical'
}

export type AppView = 'selection' | 'volume' | 'payment' | 'pouring' | 'complete';
