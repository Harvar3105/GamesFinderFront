/** Query of `GET UserData/userData`, answered with `UserData`. */
export interface BackendUserDataRequest {
  /** Blacklisted wishlist items are left out unless set. */
  includeBlacklisted?: boolean;
}

/**
 * Query of the game-scoped UserData endpoints (`hiddenGames`, `wishlist`, `wishlist/blacklist`), answered
 * with 204.
 */
export interface BackendUserGameRequest {
  /** `Game.id`, not the Steam app id. */
  gameId: string;
}
