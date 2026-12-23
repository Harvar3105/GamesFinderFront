import type { User } from "@/domain/entities/user";

// Identity roles: "ADMIN", "MANAGER", "USER". Identity normalizes role names, so they are compared case-insensitively.
const ADMIN_ROLE = "ADMIN";
const MANAGER_ROLE = "MANAGER";

function hasRole(user: User | null | undefined, role: string): boolean {
  return user?.roles.some((userRole) => userRole.toUpperCase() === role) ?? false;
}

export function isAdmin(user: User | null | undefined): boolean {
  return hasRole(user, ADMIN_ROLE);
}

export function isManager(user: User | null | undefined): boolean {
  return hasRole(user, MANAGER_ROLE);
}

/** Administrators and managers: staff accounts, which cannot delete themselves. */
export function isPrivileged(user: User | null | undefined): boolean {
  return isAdmin(user) || isManager(user);
}

/** The highest role of the user, for display. */
export function roleName(user: User): string {
  if (isAdmin(user)) return "Administrator";
  if (isManager(user)) return "Manager";
  return "User";
}
