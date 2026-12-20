import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { fontVariables } from "./fonts";
import Header from "@/components/layouts/header";
import Footer from "@/components/layouts/footer";
import ThemeProvider from "@/components/providers/theme/themeProvider";
import CurrencyProvider from "@/components/providers/currencyProvider";
import NotificationProvider from "@/components/providers/notificationProvider";
import QueryProvider from "@/components/providers/queryProvider";
import UserProvider from "@/components/providers/userProvider";
import SessionExpiryWatcher from "@/components/widgets/sessionExpiryWatcher";
import { PreferenceCookies } from "@/config/cookies";
import { ETheme } from "@/domain/entities/enums/ETheme";
import { readPageCurrency } from "@/lib/server/currency";
import { fetchCurrentUser } from "@/lib/server/session";

export const metadata: Metadata = {
  title: "Games Finder",
  description: "A web application to find best game deals, based on your steam wishlist.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialTheme =
    cookieStore.get(PreferenceCookies.theme)?.value === ETheme.DARK ? ETheme.DARK : ETheme.LIGHT;
  const initialCurrency = await readPageCurrency();
  const sessionUser = await fetchCurrentUser();

  return (
    <html lang="en" data-theme={initialTheme} className={fontVariables}>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider initialTheme={initialTheme}>
          <NotificationProvider>
            <QueryProvider>
              <UserProvider clientUser={sessionUser}>
                <CurrencyProvider initialCurrency={initialCurrency}>
                  <SessionExpiryWatcher />
                  <Header />
                  <main className="flex w-full flex-1 flex-col">{children}</main>
                  <Footer />
                </CurrencyProvider>
              </UserProvider>
            </QueryProvider>
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
