import "server-only";

import type { AxiosRequestConfig } from "axios";
import type { UserData } from "@/domain/entities/user";
import { config } from "@/lib/config";
import BackendClient from "@/lib/server/backendClient";
import type { BackendUpdatePreferencesRequest } from "@/lib/server/contracts/userData/preferences";
import type {
  BackendUserDataRequest,
  BackendUserGameRequest,
} from "@/lib/server/contracts/userData/userData";

/** Sign-in and sign-up wait for these requests, so a slow backend must not hold them up. */
const REQUEST_TIMEOUT_MS = 3_000;

function userRequestConfig(accessToken: string, params?: object): AxiosRequestConfig {
  return {
    headers: { Authorization: `Bearer ${accessToken}` },
    params,
    timeout: REQUEST_TIMEOUT_MS,
  };
}

/**
 * Backend data of the signed-in user, who is taken from the token. The methods take the access token itself,
 * because sign-in and sign-up have just received it; elsewhere call them through `withAccessToken`.
 */
export class UserDataClient extends BackendClient {
  constructor(uri: string) {
    super(uri);
  }

  /** A user without stored data gets the backend defaults, not a 404. */
  getUserData(accessToken: string, params: BackendUserDataRequest = {}): Promise<UserData> {
    return this.get<UserData>(config.userDataEndpoint, userRequestConfig(accessToken, params));
  }

  async updatePreferences(
    accessToken: string,
    preferences: BackendUpdatePreferencesRequest,
  ): Promise<void> {
    await this.put<void, BackendUpdatePreferencesRequest>(
      config.userPreferencesEndpoint,
      preferences,
      userRequestConfig(accessToken),
    );
  }

  // TODO: Used to hide a game from the catalog and to show it again (catalog and game page; UI not implemented yet).
  /** The backend answers 404 to an unknown game. */
  async hideGame(accessToken: string, gameId: string): Promise<void> {
    await this.changeGame("POST", config.userHiddenGamesEndpoint, accessToken, gameId);
  }

  async unhideGame(accessToken: string, gameId: string): Promise<void> {
    await this.changeGame("DELETE", config.userHiddenGamesEndpoint, accessToken, gameId);
  }

  // TODO: Used by the wishlist button on the game page and the account Wishlist section (UI not implemented yet).
  /** Adds the game manually, also unblocks a blacklisted item; 404 for an unknown game. */
  async addToWishlist(accessToken: string, gameId: string): Promise<void> {
    await this.changeGame("POST", config.userWishlistEndpoint, accessToken, gameId);
  }

  /**
   * Only for an item no linked platform has: for the others the backend answers 409 (the next sync would bring
   * the game back), and they can only be blacklisted. 409 also comes when concurrent changes keep conflicting.
   */
  async removeFromWishlist(accessToken: string, gameId: string): Promise<void> {
    await this.changeGame("DELETE", config.userWishlistEndpoint, accessToken, gameId);
  }

  // TODO: Used by the account Wishlist section: hide a platform game from the wishlist and restore it (UI not
  //  implemented yet).
  /** 404 when the game is not in the wishlist. */
  async blacklist(accessToken: string, gameId: string): Promise<void> {
    await this.changeGame("POST", config.userWishlistBlacklistEndpoint, accessToken, gameId);
  }

  async unblacklist(accessToken: string, gameId: string): Promise<void> {
    await this.changeGame("DELETE", config.userWishlistBlacklistEndpoint, accessToken, gameId);
  }

  /** Removes every project record of the user, the integrations and the profile picture included. */
  async deleteUserData(accessToken: string): Promise<void> {
    await this.delete<void>(config.userDataEndpoint, userRequestConfig(accessToken));
  }

  private async changeGame(
    method: "POST" | "DELETE",
    url: string,
    accessToken: string,
    gameId: string,
  ): Promise<void> {
    const params: BackendUserGameRequest = { gameId };
    await this.request<void>({ method, url, ...userRequestConfig(accessToken, params) });
  }
}

export const userDataClient = new UserDataClient(config.backendUrl);
