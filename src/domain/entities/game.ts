import type { Entity } from "./entity";
import type { Price } from "./price";

export interface GameStoreMetadata {
  tags: string[];
  positiveReviews: number;
  negativeReviews: number;
  positiveReviewsPercent: number;
}

export interface Game extends Entity {
  name: string;
  steamURL: string | null;
  steamID: number;
  inPackages: number[];
  isDLC: boolean;
  description: string | null;
  headerImage: string | null;
  isReleased: boolean;
  /** Base (non-discounted) prices in the original store (Steam), one per currency. */
  initialPrices: Price[];
  storeMetadata: GameStoreMetadata | null;
}
