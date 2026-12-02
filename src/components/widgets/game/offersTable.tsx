import { formatPrice, formatTimeAgo } from "@/components/helpers/format";
import {
  activationPlatformLabel,
  deviceLabel,
  regionLabel,
} from "@/components/helpers/offerAttributes";
import { findPrice } from "@/components/helpers/prices";
import { vendorLabel } from "@/components/helpers/vendors";
import { ButtonLink, Icon, Table, TableCell, TableHeader } from "@/components/ui";
import { EActivationPlatform } from "@/domain/entities/enums/EActivationPlatform";
import type { ECurrency } from "@/domain/entities/enums/ECurrency";
import { ERegion } from "@/domain/entities/enums/ERegion";
import type { Offer } from "@/domain/entities/offer";
import type { Price } from "@/domain/entities/price";

interface OffersTableProps {
  /** Available offers with a price in the currency: the backend filters them by availability and currency. */
  offers: Offer[];
  /** An offer keeps prices in every currency; only this one is shown. */
  currency: ECurrency;
}

interface PricedOffer {
  offer: Offer;
  /** Null only if the backend returned an offer without a price in the currency. */
  price: Price | null;
}

/** Cheapest first; offers without a price last. */
function sortByPrice(offers: PricedOffer[]): PricedOffer[] {
  return [...offers].sort((a, b) => {
    if (a.price === null || b.price === null) {
      return Number(a.price === null) - Number(b.price === null);
    }
    return a.price.amount - b.price.amount;
  });
}

// TODO: [Stage5] Filter the offers by region, platform and device on the game page.
// TODO: [Stage5] Show the price history of an offer once the backend exposes `game_offer_price_history`.
/** A game can have several offers of one vendor; the region, platform and devices tell them apart. */
export default function OffersTable({ offers, currency }: OffersTableProps) {
  const sorted = sortByPrice(
    offers.map((offer) => ({ offer, price: findPrice(offer.prices, currency) })),
  );
  const lowest = sorted.length > 0 && sorted[0].price !== null ? sorted[0] : null;

  return (
    <Table minWidth={880}>
      <thead>
        <tr>
          <TableHeader>Vendor</TableHeader>
          <TableHeader>Region</TableHeader>
          <TableHeader>Platform</TableHeader>
          <TableHeader>Devices</TableHeader>
          <TableHeader align="right">Price</TableHeader>
          <TableHeader>Updated</TableHeader>
          <TableHeader align="right">
            <span className="sr-only">Action</span>
          </TableHeader>
        </tr>
      </thead>
      <tbody>
        {sorted.map((item) => {
          const { offer, price } = item;
          const isLowest = item === lowest;
          const vendor = vendorLabel(offer.vendor);
          return (
            <tr key={offer.id}>
              <TableCell className="font-semibold">{vendor}</TableCell>
              <TableCell className="whitespace-nowrap">
                {offer.activationRegion === ERegion.UNKNOWN
                  ? "—"
                  : regionLabel(offer.activationRegion)}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {offer.activationPlatform === EActivationPlatform.UNKNOWN
                  ? "—"
                  : activationPlatformLabel(offer.activationPlatform)}
              </TableCell>
              <TableCell>
                {offer.devices.length === 0 ? "—" : offer.devices.map(deviceLabel).join(", ")}
              </TableCell>
              <TableCell
                className={
                  isLowest
                    ? "text-right font-code font-semibold whitespace-nowrap"
                    : "text-right font-code whitespace-nowrap"
                }
              >
                {price === null ? "—" : formatPrice(price.amount, price.currency)}
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {price === null ? "—" : formatTimeAgo(price.updatedAt)}
              </TableCell>
              <TableCell className="text-right">
                <ButtonLink
                  href={offer.vendorsUrl}
                  variant={isLowest ? "primary" : "secondary"}
                  aria-label={`Go to ${vendor}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Go to vendor
                  <Icon name="arrow_forward" />
                </ButtonLink>
              </TableCell>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}
