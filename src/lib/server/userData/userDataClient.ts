import "server-only";

import type { AxiosRequestConfig } from "axios";
import type { UserData } from "@/domain/entities/user";
import { config } from "@/lib/config";
import BackendClient from "@/lib/server/backendClient";
import type { BackendUpdatePreferencesRequest } from "@/lib/server/contracts/userData/preferences";

/** Sign-in and sign-up wait for these requests, so a slow backend must not hold them up. */
const REQUEST_TIMEOUT_MS = 3_000;

function userRequestConfig(accessToken: string): AxiosRequestConfig {
  return {
    headers: { Authorization: `Bearer ${accessToken}` },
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
  getUserData(accessToken: string): Promise<UserData> {
    return this.get<UserData>(config.userDataEndpoint, userRequestConfig(accessToken));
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

  /** Removes every project record of the user, the profile picture included. */
  async deleteUserData(accessToken: string): Promise<void> {
    await this.delete<void>(config.userDataEndpoint, userRequestConfig(accessToken));
  }
}

export const userDataClient = new UserDataClient(config.backendUrl);
