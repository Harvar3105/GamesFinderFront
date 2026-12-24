import { NextResponse } from "next/server";
import { toErrorResponse } from "@/lib/server/errors";
import { integrationClient } from "@/lib/server/integrations/integrationClient";
import { readSessionId, SESSION_EXPIRED_MESSAGE } from "@/lib/server/session";

// TODO: Used by the account Integrations section: linked platforms with their sync state (UI not implemented
//  yet).
export async function GET() {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  try {
    const integrations = await integrationClient.getIntegrations(sessionId);
    return NextResponse.json(integrations, { status: 200 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
