import "server-only";

import { isAxiosError } from "axios";
import { NextResponse } from "next/server";
import { toErrorResponse } from "@/lib/server/errors";
import { isAccessTokenRejected } from "@/lib/server/session";

export const INCORRECT_PASSWORD_MESSAGE = "The password is incorrect.";

/**
 * Identity answers a wrong password on the account endpoints with a plain 401. It reaches the browser as 400,
 * so that the client does not take it for an ended session.
 */
export function toAccountErrorResponse(error: unknown): NextResponse {
  if (isAxiosError(error) && error.response?.status === 401 && !isAccessTokenRejected(error)) {
    return NextResponse.json(INCORRECT_PASSWORD_MESSAGE, { status: 400 });
  }

  return toErrorResponse(error);
}
