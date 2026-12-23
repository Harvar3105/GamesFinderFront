"use client";

import { isPrivileged } from "@/components/helpers/userRoles";
import { useUser } from "@/components/providers/userProvider";
import ChangeEmailForm from "@/components/widgets/account/changeEmailForm";
import ChangePasswordForm from "@/components/widgets/account/changePasswordForm";
import DeleteAccountBlock from "@/components/widgets/account/deleteAccountBlock";
import SessionsBlock from "@/components/widgets/account/sessionsBlock";

export default function AccountSecurityPage() {
  const { user } = useUser();
  // The account layout renders this page only for a signed-in user.
  if (!user) return null;

  return (
    <>
      <ChangePasswordForm />
      <ChangeEmailForm user={user} />
      <SessionsBlock />
      {!isPrivileged(user) && <DeleteAccountBlock />}
    </>
  );
}
