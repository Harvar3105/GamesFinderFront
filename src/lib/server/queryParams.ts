import "server-only";

/** undefined when the parameter is absent, null when it is neither `true` nor `false`. */
export function readBooleanParam(value: string | null): boolean | undefined | null {
  if (value === null) return undefined;
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
}
