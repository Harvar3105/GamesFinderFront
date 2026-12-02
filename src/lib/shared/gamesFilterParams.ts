import { EActivationPlatform } from "@/domain/entities/enums/EActivationPlatform";
import { ECurrency } from "@/domain/entities/enums/ECurrency";
import { EDevice } from "@/domain/entities/enums/EDevice";
import { ERegion } from "@/domain/entities/enums/ERegion";
import { ESort } from "@/domain/entities/enums/ESort";
import { EVendor } from "@/domain/entities/enums/EVendor";
import type { GamesFilter } from "@/lib/shared/contracts/game/catalogPage";

export interface GamesFilterWithCurrency extends GamesFilter {
  name?: string;
  currency?: ECurrency;
}

function readEnum<T extends string>(
  values: Record<string, T>,
  value: string | null,
): T | undefined {
  return Object.values(values).find((item) => item === value);
}

function readNumber(value: string | null): number | undefined {
  if (value === null || value.trim() === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function readText(value: string | null): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function readList(params: URLSearchParams, key: string): string[] | undefined {
  const values = params.getAll(key).filter((value) => value.trim() !== "");
  return values.length > 0 ? values : undefined;
}

/** Repeated keys; unknown values and duplicates are dropped. */
function readEnumList<T extends string>(
  values: Record<string, T>,
  params: URLSearchParams,
  key: string,
): T[] | undefined {
  const known = Object.values(values);
  const read = [...new Set(params.getAll(key))].filter((value): value is T =>
    known.includes(value as T),
  );
  return read.length > 0 ? read : undefined;
}

/**
 * Reads the filter from the catalog page URL or the GET /api/games query. Unknown and malformed values are
 * dropped; the price range is checked separately with `validatePriceRange`.
 */
export function readGamesFilter(params: URLSearchParams): GamesFilterWithCurrency {
  return {
    name: readText(params.get("name")),
    min: readNumber(params.get("min")),
    max: readNumber(params.get("max")),
    vendor: readEnum(EVendor, params.get("vendor")),
    activationPlatforms: readEnumList(EActivationPlatform, params, "activationPlatforms"),
    devices: readEnumList(EDevice, params, "devices"),
    regions: readEnumList(ERegion, params, "regions"),
    sort: readEnum(ESort, params.get("sort")),
    tags: readList(params, "tags"),
    currency: readEnum(ECurrency, params.get("currency")),
  };
}

/** The backend rules of GamesFilter.Min / Max: the backend answers 400 to a range that breaks them. */
export function validatePriceRange(
  min: number | undefined,
  max: number | undefined,
): string | null {
  if (min !== undefined && min < 0) return "The lower price must not be negative.";
  if (max !== undefined && max < 0) return "The upper price must not be negative.";
  if (min !== undefined && max !== undefined && min > max) {
    return "The lower price must not be greater than the upper price.";
  }
  return null;
}
