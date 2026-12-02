import type { ECurrency } from "./enums/ECurrency";

/** A price in one currency. Games and offers keep at most one price per currency. */
export interface Price {
  currency: ECurrency;
  amount: number;
  /** Time of the scrape that observed the price. */
  updatedAt: string;
}
