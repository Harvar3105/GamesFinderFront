import { NextRequest, NextResponse } from "next/server";
import { readIntegrationPlatform } from "@/domain/entities/enums/EIntegrationPlatform";
import { toErrorResponse } from "@/lib/server/errors";
import { integrationClient } from "@/lib/server/integrations/integrationClient";
import { logger } from "@/lib/server/logger";
import { readSessionId, SESSION_EXPIRED_MESSAGE } from "@/lib/server/session";

// TODO: Used by the unlink button of the account Integrations section (UI not implemented yet).
/** Unlinks the platform account; answers 204 also when it was not linked, since the result is the same. */
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ platform: string }> },
) {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  const platform = readIntegrationPlatform((await params).platform);
  if (!platform) return NextResponse.json("Unknown platform", { status: 400 });

  try {
    const unlinked = await integrationClient.unlink(sessionId, platform);
    if (!unlinked) logger.info({ msg: "Platform account was not linked", ctx: { platform } });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
