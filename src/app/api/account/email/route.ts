import { NextRequest, NextResponse } from "next/server";
import type { User } from "@/domain/entities/user";
import { toAccountErrorResponse } from "@/lib/server/auth/accountErrors";
import { authClient } from "@/lib/server/auth/authClient";
import { parseChangeEmailPayload } from "@/lib/server/auth/authPayloads";
import { logger } from "@/lib/server/logger";
import {
  fetchCurrentUser,
  readSessionId,
  SESSION_EXPIRED_MESSAGE,
  withSessionTokenRotation,
} from "@/lib/server/session";

// Identity signs the user out of every other session; this one continues with the new tokens.
// Answers with the updated user, or null when it cannot be restored right after the change.
export async function POST(request: NextRequest) {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    logger.warn({ msg: "Change email request body is not JSON" });
    return NextResponse.json("Invalid request body.", { status: 400 });
  }

  const parsed = parseChangeEmailPayload(body);
  if (!parsed.ok) {
    logger.warn({ msg: "Invalid change email data", ctx: { reason: parsed.message } });
    return NextResponse.json(parsed.message, { status: 400 });
  }

  try {
    await withSessionTokenRotation(sessionId, (accessToken) =>
      authClient.changeEmail(accessToken, parsed.value),
    );
  } catch (error) {
    // Besides a wrong password: 429 lockout, 400 for an email that is invalid, taken or equals the current one.
    return toAccountErrorResponse(error);
  }

  // The change is done: a failed restore is logged by fetchCurrentUser and must not report an error.
  const user: User | null = await fetchCurrentUser();
  return NextResponse.json(user);
}
