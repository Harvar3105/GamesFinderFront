import { userDataClient } from "@/lib/server/userData/userDataClient";
import { userGameRoute } from "@/lib/server/userData/userGameRoute";

// TODO: Used by the wishlist button on the game page and the account Wishlist section (UI not implemented yet).
export const POST = userGameRoute((accessToken, gameId) =>
  userDataClient.addToWishlist(accessToken, gameId),
);

/** 409 for a game of a linked platform wishlist: it can only be blacklisted. */
export const DELETE = userGameRoute((accessToken, gameId) =>
  userDataClient.removeFromWishlist(accessToken, gameId),
);
