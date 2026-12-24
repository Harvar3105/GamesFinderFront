import type { EIntegrationPlatform } from "@/domain/entities/enums/EIntegrationPlatform";

/** Query of `GET Integrations/missingGames` (ADMIN / MANAGER), answered with `MissingIntegrationGame[]`. */
export interface BackendMissingGamesRequest {
  platform: EIntegrationPlatform;
  /** 1 to 500; the backend default is 100. */
  limit?: number;
}
