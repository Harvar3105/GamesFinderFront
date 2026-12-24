import type { EIntegrationPlatform } from "@/domain/entities/enums/EIntegrationPlatform";

/** BFF routes (src/app/api) the browser calls. */
export const BffRoutes = {
  login: "/api/login",
  registration: "/api/registration",
  logout: "/api/logout",
  logoutAll: "/api/logout-all",
  session: "/api/session",
  changePassword: "/api/account/password",
  changeEmail: "/api/account/email",
  deleteAccount: "/api/account/delete",
  userData: "/api/userData",
  games: "/api/games",
  vendors: "/api/vendors",
  tags: "/api/tags",
  game: (id: string) => `/api/games/${encodeURIComponent(id)}`,
  gameOffers: (id: string) => `/api/games/${encodeURIComponent(id)}/offers`,
  profilePicture: (userId: string) => `/api/profilePicture/${encodeURIComponent(userId)}`,
  // TODO: The routes below have no UI yet: wishlist and hidden games on the game page and in the account,
  //  the account Integrations section, missing games in the administration.
  wishlistGame: (gameId: string) => `/api/wishlist/${encodeURIComponent(gameId)}`,
  wishlistBlacklist: (gameId: string) => `/api/wishlist/${encodeURIComponent(gameId)}/blacklist`,
  hiddenGame: (gameId: string) => `/api/hiddenGames/${encodeURIComponent(gameId)}`,
  integrations: "/api/integrations",
  integration: (platform: EIntegrationPlatform) =>
    `/api/integrations/${encodeURIComponent(platform)}`,
  integrationWishlist: (platform: EIntegrationPlatform) =>
    `/api/integrations/${encodeURIComponent(platform)}/wishlist`,
  missingIntegrationGames: "/api/integrations/missingGames",
};
