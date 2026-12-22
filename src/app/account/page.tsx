"use client";

import { roleName } from "@/components/helpers/userRoles";
import { useUser } from "@/components/providers/userProvider";
import { Avatar, Panel } from "@/components/ui";

export default function AccountProfilePage() {
  const { user } = useUser();
  // The account layout renders this page only for a signed-in user.
  if (!user) return null;

  return (
    <Panel
      as="section"
      padding="attention"
      aria-labelledby="profile-title"
      className="flex flex-col gap-attention-sm"
    >
      <div className="flex flex-wrap items-center gap-related-lg">
        <Avatar userId={user.id} size="lg" />
        <div className="flex flex-col gap-related-xs">
          <h2 id="profile-title" className="typo-h2">
            {user.username}
          </h2>
          <span>{user.email}</span>
        </div>
      </div>
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-related-lg">
        <div className="flex flex-col gap-related-xs">
          <dt className="typo-small">Username</dt>
          <dd>{user.username}</dd>
        </div>
        <div className="flex flex-col gap-related-xs">
          <dt className="typo-small">Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div className="flex flex-col gap-related-xs">
          <dt className="typo-small">Role</dt>
          <dd>{roleName(user)}</dd>
        </div>
      </dl>
    </Panel>
  );
}
