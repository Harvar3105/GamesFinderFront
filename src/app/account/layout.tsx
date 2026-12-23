"use client";

import type { ReactNode } from "react";
import { roleName } from "@/components/helpers/userRoles";
import SectionPageLayout from "@/components/layouts/sectionPageLayout";
import RequireAccess from "@/components/widgets/requireAccess";
import SectionNav, { type SectionNavItem } from "@/components/widgets/sectionNav";
import { NavPages } from "@/config/navPages";

const SECTIONS: SectionNavItem[] = [
  { label: "Profile", href: NavPages.account },
  { label: "Security", href: NavPages.accountSecurity },
];

/** Shared frame of the account sections; the pages below render only for a signed-in user. */
export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAccess>
      {(user) => (
        <SectionPageLayout
          title="Account"
          roleLabel={`Role: ${roleName(user).toLowerCase()}`}
          nav={<SectionNav user={user} label="Account sections" items={SECTIONS} />}
        >
          {children}
        </SectionPageLayout>
      )}
    </RequireAccess>
  );
}
