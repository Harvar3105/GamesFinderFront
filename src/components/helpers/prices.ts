import { formatPrice } from "@/components/helpers/format";
import type { ECurrency } from "@/domain/entities/enums/ECurrency";
import type { Price } from "@/domain/entities/price";

/** The price in the currency; the backend keeps at most one per currency, and never converts. */
export function findPrice(prices: Price[], currency: ECurrency): Price | null {
  return prices.find((price) => price.currency === currency) ?? null;
}

/** The formatted price in the currency, or "—" when there is none in it. */
export function formatPriceIn(prices: Price[], currency: ECurrency): string {
  const price = findPrice(prices, currency);
  return price === null ? "—" : formatPrice(price.amount, price.currency);
}
