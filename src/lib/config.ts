import "server-only";

export class Config {
  // FIXME: [Stage6] Add the Identity manage/* role endpoints.
  public readonly identityUri: string;
  public readonly userRegisterEndpoint: string;
  public readonly userLoginEndpoint: string;
  public readonly userSessionEndpoint: string;
  public readonly userLogoutEndpoint: string;
  public readonly userLogoutAllEndpoint: string;
  public readonly userChangePasswordEndpoint: string;
  public readonly userChangeEmailEndpoint: string;
  public readonly userDeleteAccountEndpoint: string;
  public readonly tokenRefreshEndpoint: string;
  public readonly tokenValidateEndpoint: string;

  public readonly backendUrl: string;
  public readonly catalogPageEndpoint: string;
  public readonly gameEndpoint: string;
  public readonly gameOffersEndpoint: string;
  public readonly vendorsEndpoint: string;
  public readonly tagsEndpoint: string;
  public readonly profilePictureEndpoint: string;

  public readonly userDataEndpoint: string;
  public readonly userPreferencesEndpoint: string;
  public readonly userHiddenGamesEndpoint: string;
  public readonly userWishlistEndpoint: string;
  public readonly userWishlistBlacklistEndpoint: string;
  /** Base path of the linked platform accounts: `/<platform>`, `/<platform>/wishlist`, `/missingGames`. */
  public readonly integrationsEndpoint: string;

  public readonly steamScrapeEndpoint: string;
  public readonly instantGamingScrapeIdsEndpoint: string;
  public readonly instantGamingScrapeRangeEndpoint: string;
  public readonly instantGamingScrapeUpToEndpoint: string;

  public readonly redisHost: string;
  public readonly redisPort: number;
  public readonly redisPassword: string;
  public readonly redisDB: number;

  /** Session lifetime without "Remember me": the cookie maxAge and the Redis TTL, extended on every request. */
  public readonly sessionShortTtlSeconds: number;
  /** Inactivity after which a short session warns the user that it is about to expire; less than the short TTL. */
  public readonly sessionShortNotifyTtlSeconds: number;
  /** Session lifetime with "Remember me", extended the same way. */
  public readonly sessionPersistentTtlSeconds: number;

  /** Largest `pageSize` the BFF passes to the backend, which has no upper bound of its own. */
  public readonly maxPageSize: number;

  constructor() {
    this.identityUri = process.env.IDENTITY_URI!;
    this.userRegisterEndpoint = process.env.USER_REGISTRATION!;
    this.userLoginEndpoint = process.env.USER_LOGIN!;
    this.userSessionEndpoint = process.env.USER_SESSION!;
    this.userLogoutEndpoint = process.env.USER_LOGOUT!;
    this.userLogoutAllEndpoint = process.env.USER_LOGOUT_ALL!;
    this.userChangePasswordEndpoint = process.env.USER_CHANGE_PASSWORD!;
    this.userChangeEmailEndpoint = process.env.USER_CHANGE_EMAIL!;
    this.userDeleteAccountEndpoint = process.env.USER_DELETE_ACCOUNT!;
    this.tokenRefreshEndpoint = process.env.TOKEN_REFRESH!;
    this.tokenValidateEndpoint = process.env.TOKEN_VALIDATE!;

    this.backendUrl = process.env.BACKEND_URL!;
    this.catalogPageEndpoint = process.env.BACKEND_GET_CATALOG_PAGE!;
    this.gameEndpoint = process.env.BACKEND_GET_GAME!;
    this.gameOffersEndpoint = process.env.BACKEND_GET_GAME_OFFERS!;
    this.vendorsEndpoint = process.env.BACKEND_GET_VENDORS!;
    this.tagsEndpoint = process.env.BACKEND_GET_TAGS!;
    this.profilePictureEndpoint = process.env.BACKEND_PROFILE_PICTURE!;

    this.userDataEndpoint = process.env.BACKEND_USER_DATA!;
    this.userPreferencesEndpoint = process.env.BACKEND_USER_PREFERENCES!;
    this.userHiddenGamesEndpoint = process.env.BACKEND_USER_HIDDEN_GAMES!;
    this.userWishlistEndpoint = process.env.BACKEND_USER_WISHLIST!;
    this.userWishlistBlacklistEndpoint = process.env.BACKEND_USER_WISHLIST_BLACKLIST!;
    this.integrationsEndpoint = process.env.BACKEND_INTEGRATIONS!;

    this.steamScrapeEndpoint = process.env.BACKEND_SCRAPE_STEAM!;
    this.instantGamingScrapeIdsEndpoint = process.env.BACKEND_SCRAPE_IG_IDS!;
    this.instantGamingScrapeRangeEndpoint = process.env.BACKEND_SCRAPE_IG_RANGE!;
    this.instantGamingScrapeUpToEndpoint = process.env.BACKEND_SCRAPE_IG_UP_TO!;

    this.redisHost = process.env.REDIS_HOST!;
    this.redisPort = Number.parseInt(process.env.REDIS_PORT!);
    this.redisPassword = process.env.REDIS_PASSWORD!;
    this.redisDB = Number.parseInt(process.env.REDIS_DATABASE!);

    this.sessionShortTtlSeconds = readPositiveInt("SESSION_SHORT_TTL_SECONDS", 60 * 30);
    const notifyTtlSeconds = readPositiveInt(
      "SESSION_SHORT_NOTIFY_TTL_SECONDS",
      this.sessionShortTtlSeconds - 60 * 5,
    );
    this.sessionShortNotifyTtlSeconds =
      notifyTtlSeconds < this.sessionShortTtlSeconds
        ? notifyTtlSeconds
        : Math.floor(this.sessionShortTtlSeconds * 0.8);
    this.sessionPersistentTtlSeconds = readPositiveInt(
      "SESSION_PERSISTENT_TTL_SECONDS",
      60 * 60 * 24 * 30,
    );

    this.maxPageSize = readPositiveInt("MAX_PAGE_SIZE", 100);
  }
}

function readPositiveInt(name: string, fallback: number): number {
  const value = Number(process.env[name]);
  return Number.isInteger(value) && value > 0 ? value : fallback;
}

export const config = new Config();
