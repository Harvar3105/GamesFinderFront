import "server-only";

import { isAxiosError } from "axios";
import type { EIntegrationPlatform } from "@/domain/entities/enums/EIntegrationPlatform";
import type {
  IntegrationWishlist,
  MissingIntegrationGame,
  UserIntegration,
} from "@/domain/entities/integration";
import { config } from "@/lib/config";
import BackendClient from "@/lib/server/backendClient";
import type { BackendMissingGamesRequest } from "@/lib/server/contracts/integrations/integrations";

function platformUrl(platform: EIntegrationPlatform): string {
  return `${config.integrationsEndpoint}/${encodeURIComponent(platform)}`;
}

// TODO: Add linking (Steam OpenID) once the backend implements it.
/** External platform accounts linked by the signed-in user, who is taken from the token. */
export class IntegrationClient extends BackendClient {
  constructor(uri: string) {
    super(uri);
  }

  // TODO: Used by the account Integrations section: linked platforms with their sync state (UI not implemented
  //  yet).
  getIntegrations(sessionId: string): Promise<UserIntegration[]> {
    return this.authorizedRequest<UserIntegration[]>(sessionId, {
      method: "GET",
      url: config.integrationsEndpoint,
    });
  }

  // TODO: Used by the account Integrations section: the platform wishlist, with the games the catalog does not
  //  have (UI not implemented yet).
  /** The wishlist as of the last sync; null when the platform is not linked. */
  async getWishlist(
    sessionId: string,
    platform: EIntegrationPlatform,
  ): Promise<IntegrationWishlist | null> {
    try {
      return await this.authorizedRequest<IntegrationWishlist>(sessionId, {
        method: "GET",
        url: `${platformUrl(platform)}/wishlist`,
      });
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) return null;
      throw error;
    }
  }

  // TODO: Used by the unlink button of the account Integrations section (UI not implemented yet).
  /**
   * Unlinks the platform account and removes the platform from the wishlist (blacklisted items stay); false when
   * it was not linked.
   */
  async unlink(sessionId: string, platform: EIntegrationPlatform): Promise<boolean> {
    const status = await this.authorizedRequest<number>(sessionId, {
      method: "DELETE",
      url: platformUrl(platform),
      validateStatus: (status) => status === 204 || status === 404,
      transformResponse: (_data, _headers, status) => status,
    });

    return status === 204;
  }

  // TODO: Used by the administration: games to request from the Ingestor (UI not implemented yet).
  /** Games of all users' platform wishlists that the catalog does not have, the most wished first. */
  getMissingGames(
    sessionId: string,
    params: BackendMissingGamesRequest,
  ): Promise<MissingIntegrationGame[]> {
    return this.authorizedRequest<MissingIntegrationGame[]>(sessionId, {
      method: "GET",
      url: `${config.integrationsEndpoint}/missingGames`,
      params,
    });
  }
}

export const integrationClient = new IntegrationClient(config.backendUrl);
