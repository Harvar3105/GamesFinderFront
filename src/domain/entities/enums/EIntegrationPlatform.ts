/** An external platform whose user account can be linked to GamesFinder; not the same as an activation platform. */
export enum EIntegrationPlatform {
  STEAM = "Steam",
}

export function readIntegrationPlatform(
  value: string | null | undefined,
): EIntegrationPlatform | undefined {
  return Object.values(EIntegrationPlatform).find((platform) => platform === value);
}
