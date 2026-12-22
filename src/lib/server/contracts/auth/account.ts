// Identity requests on the caller's own account. Each one repeats the password, so a stolen access token
// alone is not enough. changePassword and changeEmail answer with IdentityTokens of a new session.

export interface IdentityChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface IdentityChangeEmailRequest {
  password: string;
  newEmail: string;
}

export interface IdentityDeleteAccountRequest {
  password: string;
}
