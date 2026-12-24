import "server-only";

import { NextRequest, NextResponse } from "next/server";
import { toErrorResponse } from "@/lib/server/errors";
import { readSessionId, SESSION_EXPIRED_MESSAGE, withAccessToken } from "@/lib/server/session";

type UserGameChange = (accessToken: string, gameId: string) => Promise<void>;
type UserGameRouteHandler = (
  request: NextRequest,
  context: { params: Promise<{ gameId: string }> },
) => Promise<NextResponse>;

/**
 * Handler of the BFF routes that change one game of the signed-in user's data (`/api/wishlist/<gameId>`,
 * `/api/hiddenGames/<gameId>` …): 204 on success; backend errors (404 unknown game, 409 wishlist conflicts)
 * pass through with their status and message.
 */
export function userGameRoute(change: UserGameChange): UserGameRouteHandler {
  return async (_request, { params }) => {
    const sessionId = await readSessionId();
    if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

    const { gameId } = await params;

    try {
      await withAccessToken(sessionId, (accessToken) => change(accessToken, gameId));
      return new NextResponse(null, { status: 204 });
    } catch (error) {
      return toErrorResponse(error);
    }
  };
}
