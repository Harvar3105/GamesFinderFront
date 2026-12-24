import { NextRequest, NextResponse } from "next/server";
import { readIntegrationPlatform } from "@/domain/entities/enums/EIntegrationPlatform";
import { toErrorResponse } from "@/lib/server/errors";
import { integrationClient } from "@/lib/server/integrations/integrationClient";
import { readSessionId, SESSION_EXPIRED_MESSAGE } from "@/lib/server/session";

const MAX_LIMIT = 500;

// TODO: Used by the administration: games to request from the Ingestor (UI not implemented yet).
/** ADMIN / MANAGER: the backend checks the role and answers 403 to other users. */
export async function GET(request: NextRequest) {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  const searchParams = request.nextUrl.searchParams;
  const platform = readIntegrationPlatform(searchParams.get("platform"));
  if (!platform) return NextResponse.json("Unknown or missing platform", { status: 400 });

  const rawLimit = searchParams.get("limit");
  const limit = rawLimit === null ? undefined : Number(rawLimit);
  if (limit !== undefined && !(Number.isInteger(limit) && limit >= 1 && limit <= MAX_LIMIT)) {
    return NextResponse.json(`limit must be an integer from 1 to ${MAX_LIMIT}`, { status: 400 });
  }

  try {
    const games = await integrationClient.getMissingGames(sessionId, { platform, limit });
    return NextResponse.json(games, { status: 200 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
