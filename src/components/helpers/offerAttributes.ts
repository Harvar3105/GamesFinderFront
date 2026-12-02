import { EActivationPlatform } from "@/domain/entities/enums/EActivationPlatform";
import { EDevice } from "@/domain/entities/enums/EDevice";
import { ERegion } from "@/domain/entities/enums/ERegion";

const ACTIVATION_PLATFORM_LABELS: Record<EActivationPlatform, string> = {
  [EActivationPlatform.UNKNOWN]: "Unknown",
  [EActivationPlatform.STEAM]: "Steam",
  [EActivationPlatform.EPIC_GAMES]: "Epic Games",
  [EActivationPlatform.GOG]: "GOG",
  [EActivationPlatform.UBISOFT_CONNECT]: "Ubisoft Connect",
  [EActivationPlatform.EA_APP]: "EA app",
  [EActivationPlatform.BATTLE_NET]: "Battle.net",
  [EActivationPlatform.ROCKSTAR]: "Rockstar",
  [EActivationPlatform.MICROSOFT_STORE]: "Microsoft Store",
  [EActivationPlatform.XBOX]: "Xbox",
  [EActivationPlatform.PLAYSTATION]: "PlayStation",
  [EActivationPlatform.NINTENDO]: "Nintendo",
  [EActivationPlatform.OTHER]: "Other",
};

const DEVICE_LABELS: Record<EDevice, string> = {
  [EDevice.PC]: "PC",
  [EDevice.MAC]: "Mac",
  [EDevice.LINUX]: "Linux",
  [EDevice.XBOX_ONE]: "Xbox One",
  [EDevice.XBOX_SERIES_S]: "Xbox Series S",
  [EDevice.XBOX_SERIES_X]: "Xbox Series X",
  [EDevice.PLAYSTATION_4]: "PS4",
  [EDevice.PLAYSTATION_5]: "PS5",
  [EDevice.NINTENDO_SWITCH]: "Switch",
  [EDevice.OTHER]: "Other",
};

const REGION_LABELS: Record<ERegion, string> = {
  [ERegion.UNKNOWN]: "Unknown",
  [ERegion.GLOBAL]: "Global",
  [ERegion.EUROPE]: "Europe",
  [ERegion.NORTH_AMERICA]: "North America",
  [ERegion.LATIN_AMERICA]: "Latin America",
  [ERegion.RU_CIS]: "RU / CIS",
  [ERegion.ASIA]: "Asia",
  [ERegion.OTHER]: "Other",
};

// An unknown value from the backend is shown as is.

export function activationPlatformLabel(platform: EActivationPlatform): string {
  return ACTIVATION_PLATFORM_LABELS[platform] ?? platform;
}

export function deviceLabel(device: EDevice): string {
  return DEVICE_LABELS[device] ?? device;
}

export function regionLabel(region: ERegion): string {
  return REGION_LABELS[region] ?? region;
}
