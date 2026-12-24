import { userDataClient } from "@/lib/server/userData/userDataClient";
import { userGameRoute } from "@/lib/server/userData/userGameRoute";

// TODO: Used by the account Wishlist section: hide a platform game from the wishlist and restore it (UI not
//  implemented yet).
export const POST = userGameRoute((accessToken, gameId) =>
  userDataClient.blacklist(accessToken, gameId),
);

export const DELETE = userGameRoute((accessToken, gameId) =>
  userDataClient.unblacklist(accessToken, gameId),
);
