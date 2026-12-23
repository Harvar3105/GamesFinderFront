import { NextRequest, NextResponse } from "next/server";
import { toAccountErrorResponse } from "@/lib/server/auth/accountErrors";
import { authClient } from "@/lib/server/auth/authClient";
import { parseChangePasswordPayload } from "@/lib/server/auth/authPayloads";
import { logger } from "@/lib/server/logger";
import {
  readSessionId,
  SESSION_EXPIRED_MESSAGE,
  withSessionTokenRotation,
} from "@/lib/server/session";

// Identity signs the user out of every other session; this one continues with the new tokens.
export async function POST(request: NextRequest) {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    logger.warn({ msg: "Change password request body is not JSON" });
    return NextResponse.json("Invalid request body.", { status: 400 });
  }

  const parsed = parseChangePasswordPayload(body);
  if (!parsed.ok) {
    logger.warn({ msg: "Invalid change password data", ctx: { reason: parsed.message } });
    return NextResponse.json(parsed.message, { status: 400 });
  }

  try {
    await withSessionTokenRotation(sessionId, (accessToken) =>
      authClient.changePassword(accessToken, parsed.value),
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    // Besides a wrong password: 429 lockout, 400 for a password that breaks the policy or equals the current one.
    return toAccountErrorResponse(error);
  }
}
