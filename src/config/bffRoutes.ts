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
};
