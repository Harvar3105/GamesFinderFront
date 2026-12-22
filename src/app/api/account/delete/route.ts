import { NextRequest, NextResponse } from "next/server";
import { isPrivileged } from "@/components/helpers/userRoles";
import { toAccountErrorResponse } from "@/lib/server/auth/accountErrors";
import { authClient } from "@/lib/server/auth/authClient";
import { parseDeleteAccountPayload } from "@/lib/server/auth/authPayloads";
import { logger } from "@/lib/server/logger";
import {
  deleteSession,
  deleteSessionCookie,
  fetchCurrentUser,
  isAccessTokenRejected,
  readSessionId,
  SESSION_EXPIRED_MESSAGE,
  withAccessToken,
} from "@/lib/server/session";
import { userDataClient } from "@/lib/server/userData/userDataClient";

const PRIVILEGED_ACCOUNT_MESSAGE = "Administrator and manager accounts cannot be deleted.";

// The account lives in Identity and its data in the backend, with no transaction between them. Identity goes
// first, because it checks the password: a wrong one must not cost the user their data. The backend then
// accepts the same access token until it expires, since it validates tokens offline (JWKS).
export async function POST(request: NextRequest) {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    logger.warn({ msg: "Delete account request body is not JSON" });
    return NextResponse.json("Invalid request body.", { status: 400 });
  }

  const parsed = parseDeleteAccountPayload(body);
  if (!parsed.ok) {
    logger.warn({ msg: "Invalid delete account data", ctx: { reason: parsed.message } });
    return NextResponse.json(parsed.message, { status: 400 });
  }

  // Roles come from Identity, not from the client. Staff accounts are kept by the project, although Identity
  // itself lets anyone but the last root holder delete their account.
  // FIXME: fetchCurrentUser returns null for any failure, so an unreachable Identity is answered with 401
  // "session expired" instead of 503. Restore the user here in a way that tells these cases apart.
  const user = await fetchCurrentUser();
  if (!user) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });
  if (isPrivileged(user)) return NextResponse.json(PRIVILEGED_ACCOUNT_MESSAGE, { status: 403 });

  let accessToken: string;
  try {
    accessToken = await withAccessToken(
      sessionId,
      async (token) => {
        await authClient.deleteAccount(token, parsed.value);
        return token;
      },
      isAccessTokenRejected,
    );
  } catch (error) {
    // Besides a wrong password: 429 lockout.
    return toAccountErrorResponse(error);
  }

  try {
    await userDataClient.deleteUserData(accessToken);
  } catch (error) {
    // TODO: Move the deletion of the user data to a Redis-backed queue with retries, so that a backend failure
    // here does not leave the data of a deleted account behind.
    logger.error({
      msg: "The account is deleted in Identity, but its backend data is not",
      ctx: { userId: user.id },
      data: error instanceof Error ? error : { error },
    });
  }

  // Identity removed the refresh tokens of the account, so there is nothing to revoke.
  await deleteSession(sessionId);
  await deleteSessionCookie();

  return NextResponse.json({ success: true });
}
