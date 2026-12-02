import type { Entity } from "./entity";
import type { EActivationPlatform } from "./enums/EActivationPlatform";
import type { EDevice } from "./enums/EDevice";
import type { ERegion } from "./enums/ERegion";
import type { EVendor } from "./enums/EVendor";
import type { Price } from "./price";

/** A single vendor's offer. A game can have several offers of one vendor (regions, platforms). */
export interface Offer extends Entity {
  gameId: string;
  vendorsGameId: string;
  vendor: EVendor;
  vendorsUrl: string;
  available: boolean;
  /** Current prices, one per currency. */
  prices: Price[];
  activationPlatform: EActivationPlatform;
  /** Empty when the devices are unknown. */
  devices: EDevice[];
  activationRegion: ERegion;
  offerName: string;
}
