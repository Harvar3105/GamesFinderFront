import { NextRequest, NextResponse } from "next/server";
import { readIntegrationPlatform } from "@/domain/entities/enums/EIntegrationPlatform";
import { toErrorResponse } from "@/lib/server/errors";
import { integrationClient } from "@/lib/server/integrations/integrationClient";
import { readSessionId, SESSION_EXPIRED_MESSAGE } from "@/lib/server/session";

// TODO: Used by the account Integrations section: the platform wishlist, with the games the catalog does not
//  have (UI not implemented yet).
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ platform: string }> },
) {
  const sessionId = await readSessionId();
  if (!sessionId) return NextResponse.json(SESSION_EXPIRED_MESSAGE, { status: 401 });

  const platform = readIntegrationPlatform((await params).platform);
  if (!platform) return NextResponse.json("Unknown platform", { status: 400 });

  try {
    const wishlist = await integrationClient.getWishlist(sessionId, platform);
    if (!wishlist) {
      return NextResponse.json("The platform account is not linked.", { status: 404 });
    }
    return NextResponse.json(wishlist, { status: 200 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
