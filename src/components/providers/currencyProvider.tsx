"use client";

import { writePreferenceCookie } from "@/components/helpers/preferenceCookies";
import { PreferenceCookies } from "@/config/cookies";
import type { ECurrency } from "@/domain/entities/enums/ECurrency";
import { createContext, useContext, useState, ReactNode } from "react";

interface CurrencyContextValue {
  savedCurrency: ECurrency;
  /** Also writes the cookie; pages already rendered on the server need a `router.refresh()` to show it. */
  saveCurrency: (next: ECurrency) => void;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

/** The saved currency. The layout is not re-rendered on navigation, so the client keeps it itself. */
export default function CurrencyProvider({
  initialCurrency,
  children,
}: {
  /** The currency resolved from the cookie when the layout was rendered. */
  initialCurrency: ECurrency;
  children: ReactNode;
}) {
  const [savedCurrency, setSavedCurrency] = useState(initialCurrency);

  const saveCurrency = (next: ECurrency) => {
    setSavedCurrency(next);
    writePreferenceCookie(PreferenceCookies.currency, next);
  };

  return (
    <CurrencyContext.Provider value={{ savedCurrency, saveCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useSavedCurrency() {
  const context = useContext(CurrencyContext);
  if (context === null) throw new Error("useSavedCurrency must be used within CurrencyProvider");
  return context;
}
