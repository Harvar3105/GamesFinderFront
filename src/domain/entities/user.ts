import type { Entity } from "./entity";
import type { ECurrency } from "./enums/ECurrency";
import type { EIntegrationPlatform } from "./enums/EIntegrationPlatform";

/**
 * The signed-in user as the BFF returns it: the Identity account and its roles. The profile picture is
 * stored by the backend on its own and loaded by the user id (see Avatar).
 */
export interface User {
  id: string;
  createdAt: string;
  lastLogin: string | null;
  username: string;
  email: string;
  roles: string[];
}

/**
 * A game of the user's wishlist. An item stays while it is manual, blacklisted or on a linked platform wishlist;
 * an item from a platform cannot be removed, only blacklisted.
 */
export interface UserWishlistItem {
  gameId: string;
  /** The earliest date the game was added, manually or on any platform. */
  addedAt: string;
  /** Added by the user in GamesFinder. */
  isManual: boolean;
  /** Linked platforms whose wishlist has the game. */
  sources: EIntegrationPlatform[];
  /** Left out of the wishlist; syncs neither remove nor restore it. */
  isBlacklisted: boolean;
}

/**
 * Backend data of a user; its id is the Identity user id. The profile picture and the linked platform accounts
 * (`UserIntegration`) are not part of it.
 */
export interface UserData extends Entity {
  /** Blacklisted items only when requested with `includeBlacklisted`. */
  wishlist: UserWishlistItem[];
  /** Games hidden from the catalog (`Game.id`); not the same as blacklisted wishlist items. */
  hiddenGameIds: string[];
  preferredCurrency: ECurrency;
  /** ISO 3166-1 alpha-2 country code. */
  region: string | null;
}
