import type { Game } from "@/domain/entities/game";
import type { EActivationPlatform } from "@/domain/entities/enums/EActivationPlatform";
import type { ECurrency } from "@/domain/entities/enums/ECurrency";
import type { EDevice } from "@/domain/entities/enums/EDevice";
import type { ERegion } from "@/domain/entities/enums/ERegion";
import type { ESort } from "@/domain/entities/enums/ESort";
import type { EVendor } from "@/domain/entities/enums/EVendor";

/**
 * The backend GamesFilter. Prices are compared with the lowest offer price in the requested currency.
 * The offer conditions (`vendor`, `activationPlatforms`, `devices`, `regions`) apply to the same offers that give
 * the price, so the price filter, the price sort and the lowest price come only from offers matching all of them.
 * An empty list does not filter.
 */
export interface GamesFilter {
  min?: number;
  max?: number;
  vendor?: EVendor;
  /** The offer is activated on one of these platforms. */
  activationPlatforms?: EActivationPlatform[];
  /** The offer runs on at least one of these devices. */
  devices?: EDevice[];
  /** The offer is activated in one of these regions; Global and Unknown offers always match. */
  regions?: ERegion[];
  sort?: ESort;
  /** A game must have every listed tag. */
  tags?: string[];
}

/** Query of GET /api/games and of the backend Game/getCatalogPage. */
export interface CatalogPageRequest extends GamesFilter {
  /** Case-insensitive part of the game name; omitted for the catalog start page. */
  name?: string;
  page: number;
  pageSize: number;
  /** Required: the backend compares and filters prices only among offers in this currency, without conversion. */
  currency: ECurrency;
}

export interface CatalogGame {
  /** Comes without offers. */
  game: Game;
  /** In the requested currency; null when the game has no priced offer in it. */
  lowestPrice: number | null;
  /** Vendors with an available offer for the game, regardless of the currency and vendor filter. */
  availableVendors: EVendor[];
}

/** Response of GET /api/games and of the backend Game/getCatalogPage. */
export interface CatalogPageResponse {
  games: CatalogGame[];
  totalGamesCount: number;
}
