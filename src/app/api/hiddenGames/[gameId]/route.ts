import { userDataClient } from "@/lib/server/userData/userDataClient";
import { userGameRoute } from "@/lib/server/userData/userGameRoute";

// TODO: Used to hide a game from the catalog and to show it again (catalog and game page; UI not implemented yet).
export const POST = userGameRoute((accessToken, gameId) =>
  userDataClient.hideGame(accessToken, gameId),
);

export const DELETE = userGameRoute((accessToken, gameId) =>
  userDataClient.unhideGame(accessToken, gameId),
);
