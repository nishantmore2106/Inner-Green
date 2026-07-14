export interface Story {
  id: string;
  title: string;
  category: string;
  image: string;
  rotation: number;
}

export interface Metric {
  id: string;
  value: string;
  label: string;
}

export interface Product {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
}

import cardRoots from "./assets/images/card_roots_1784049873459.jpg";
import cardMossStone from "./assets/images/card_moss_stone_1784049890208.jpg";
import productGreenSpaces from "./assets/images/product_green_spaces_1784049907187.jpg";
import productEcoStove from "./assets/images/product_ecostove_1784049920960.jpg";
import natureLabObject from "./assets/images/nature_lab_object_1784049936273.jpg";

// Asset Paths matching our high-quality generated assets
export const ASSETS = {
  HERO_MOSS: "/image.png", // Will be manually replaced by the user
  HERO_FALLBACK: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?auto=format&fit=crop&w=1200&q=80", // Elegant dark moss placeholder
  CARD_ROOTS: cardRoots,
  CARD_MOSS_STONE: cardMossStone,
  PRODUCT_GREEN_SPACES: productGreenSpaces,
  PRODUCT_ECOSTOVE: productEcoStove,
  NATURE_LAB_OBJECT: natureLabObject,
};
