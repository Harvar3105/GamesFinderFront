import "server-only";

import { isAxiosError } from "axios";
import type { ECurrency } from "@/domain/entities/enums/ECurrency";
import { logger } from "@/lib/server/logger";
import { userDataClient } from "@/lib/server/userData/userDataClient";

/**
 * For a new account only: the request would clear the region of an existing one. The account already exists by
 * then, so a failure is logged and never thrown.
 */
export async function saveInitialPreferredCurrency(
  accessToken: string,
  preferredCurrency: ECurrency,
): Promise<void> {
  try {
    await userDataClient.updatePreferences(accessToken, { preferredCurrency });
  } catch (error) {
    logger.error({
      msg: "Cannot save the preferred currency of a new user",
      data: isAxiosError(error)
        ? { status: error.response?.status, code: error.code }
        : error instanceof Error
          ? error
          : { error },
    });
  }
}
