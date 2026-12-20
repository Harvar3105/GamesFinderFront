import { NextResponse } from "next/server";
import { toErrorResponse } from "@/lib/server/errors";
import { readSessionId, SESSION_EXPIRED_MESSAGE, withAccessToken } from "@/lib/server/session";
import { userDataClient } from "@/lib/server/userData/userDataClient";

export async function GET() {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  try {
    const userData = await withAccessToken(sessionId, (accessToken) =>
      userDataClient.getUserData(accessToken),
    );
    return NextResponse.json(userData, { status: 200 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
