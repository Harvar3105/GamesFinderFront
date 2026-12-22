"use client";

import { useUser } from "@/components/providers/userProvider";
import ChangeEmailForm from "@/components/widgets/account/changeEmailForm";
import ChangePasswordForm from "@/components/widgets/account/changePasswordForm";

// FIXME: [Stage5] Add the sessions and delete account blocks.
export default function AccountSecurityPage() {
  const { user } = useUser();
  // The account layout renders this page only for a signed-in user.
  if (!user) return null;

  return (
    <>
      <ChangePasswordForm />
      <ChangeEmailForm user={user} />
    </>
  );
}
