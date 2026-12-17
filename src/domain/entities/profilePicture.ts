/**
 * Metadata of a user's uploaded profile picture, as the backend returns it after an upload. The backend stores
 * the picture apart from UserData, keyed by the user id; the image itself is loaded by that id
 * (`GET /api/profilePicture/<userId>`).
 */
export interface ProfilePictureMetadata {
  contentType: string;
  width: number;
  height: number;
  sizeBytes: number;
  /** SHA-256 of the image in lowercase hex; the ETag of the picture (without quotes). */
  contentHash: string;
  updatedAt: string;
}
