import type { ECurrency } from "@/domain/entities/enums/ECurrency";

/** `PUT UserData/preferences`, answered with 204. It replaces both fields: an omitted region is cleared. */
export interface BackendUpdatePreferencesRequest {
  preferredCurrency: ECurrency;
  /** ISO 3166-1 alpha-2 country code. */
  region?: string;
}
