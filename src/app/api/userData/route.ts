import { NextRequest, NextResponse } from "next/server";
import { toErrorResponse } from "@/lib/server/errors";
import { readBooleanParam } from "@/lib/server/queryParams";
import { readSessionId, SESSION_EXPIRED_MESSAGE, withAccessToken } from "@/lib/server/session";
import { userDataClient } from "@/lib/server/userData/userDataClient";

export async function GET(request: NextRequest) {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  const includeBlacklisted = readBooleanParam(
    request.nextUrl.searchParams.get("includeBlacklisted"),
  );
  if (includeBlacklisted === null) {
    return NextResponse.json("includeBlacklisted must be true or false", { status: 400 });
  }

  try {
    const userData = await withAccessToken(sessionId, (accessToken) =>
      userDataClient.getUserData(accessToken, { includeBlacklisted }),
    );
    return NextResponse.json(userData, { status: 200 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
