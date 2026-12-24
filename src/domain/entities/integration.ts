import type { EIntegrationPlatform } from "./enums/EIntegrationPlatform";
import type { EWishlistSyncStatus } from "./enums/EWishlistSyncStatus";

/**
 * An external platform account linked by the user, as the backend lists it. The wishlist fields are null for a
 * platform without a wishlist.
 */
export interface UserIntegration {
  platform: EIntegrationPlatform;
  /** The account id in the platform system (the SteamId64 for Steam), a string to fit any platform. */
  externalUserId: string;
  linkedAt: string;
  wishlistSyncStatus: EWishlistSyncStatus | null;
  wishlistSyncedAt: string | null;
  wishlistGameCount: number | null;
  /** Games of the platform wishlist that the catalog does not have. */
  missingGameCount: number | null;
}

/** The wishlist of a linked platform as of its last sync. The wishlist the user sees is `UserData.wishlist`. */
export interface IntegrationWishlist {
  platform: EIntegrationPlatform;
  syncStatus: EWishlistSyncStatus;
  syncedAt: string | null;
  items: IntegrationWishlistItem[];
}

export interface IntegrationWishlistItem {
  /** The game id in the platform system (the Steam app id for Steam). */
  externalAppId: string;
  addedAt: string;
  /** The catalog game; null while the catalog does not have it. */
  gameId: string | null;
}

/** A game of the users' platform wishlists that the catalog does not have. */
export interface MissingIntegrationGame {
  externalAppId: string;
  /** How many users wish for the game. */
  userCount: number;
}
