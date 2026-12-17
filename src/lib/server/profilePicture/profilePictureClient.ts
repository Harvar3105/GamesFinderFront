import "server-only";

import type { ProfilePictureMetadata } from "@/domain/entities/profilePicture";
import { config } from "@/lib/config";
import BackendClient from "@/lib/server/backendClient";

/** Backend response headers that the BFF passes to the browser together with the picture. */
const FORWARDED_HEADERS = [
  "content-type",
  "etag",
  "last-modified",
  "cache-control",
  "x-content-type-options",
  "content-security-policy",
] as const;

export interface ProfilePictureResult {
  /** 200 with the picture, 304 when the ETag still matches, 404 when the user has no picture (or is unknown). */
  status: 200 | 304 | 404;
  body: ArrayBuffer | null;
  headers: Headers;
}

// FIXME: [Stage6] Moderation: DELETE <endpoint>/<userId> (ADMIN / MANAGER).
/**
 * Profile pictures, stored by the backend apart from UserData and keyed by the user id. GET is anonymous, so
 * no token is sent; upload and delete act on the signed-in user's own picture, taken from the token.
 */
export class ProfilePictureClient extends BackendClient {
  constructor(uri: string) {
    super(uri);
  }

  /** Other statuses are thrown as axios errors, to be answered with toErrorResponse. */
  async getPicture(userId: string, ifNoneMatch: string | null): Promise<ProfilePictureResult> {
    const response = await this.client.get<ArrayBuffer>(
      `${config.profilePictureEndpoint}/${encodeURIComponent(userId)}`,
      {
        responseType: "arraybuffer",
        headers: ifNoneMatch ? { "If-None-Match": ifNoneMatch } : undefined,
        validateStatus: (status) => status === 200 || status === 304 || status === 404,
      },
    );

    const headers = new Headers();
    for (const name of FORWARDED_HEADERS) {
      const value = response.headers[name];
      if (typeof value === "string") headers.set(name, value);
    }

    const status = response.status as ProfilePictureResult["status"];
    return { status, body: status === 200 ? response.data : null, headers };
  }

  /**
   * Replaces the signed-in user's picture. The backend detects the format from the content, so the file name
   * and type do not matter; a file it rejects (too large, wrong format or dimensions) is thrown as an axios
   * error (400 / 413) with a readable message.
   */
  uploadPicture(sessionId: string, file: Blob): Promise<ProfilePictureMetadata> {
    const form = new FormData();
    form.append("file", file);

    return this.authorizedRequest<ProfilePictureMetadata>(sessionId, {
      method: "PUT",
      url: config.profilePictureEndpoint,
      data: form,
      // Overrides the JSON default; axios adds the boundary.
      headers: { "Content-Type": "multipart/form-data" },
    });
  }

  /** Removes the signed-in user's picture; false when there was none. */
  async deletePicture(sessionId: string): Promise<boolean> {
    const status = await this.authorizedRequest<number>(sessionId, {
      method: "DELETE",
      url: config.profilePictureEndpoint,
      validateStatus: (status) => status === 204 || status === 404,
      transformResponse: (_data, _headers, status) => status,
    });

    return status === 204;
  }
}

export const profilePictureClient = new ProfilePictureClient(config.backendUrl);
