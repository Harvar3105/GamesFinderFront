"use client";

import { useSignOut } from "@/components/hooks/useSignOut";
import { Button, Panel, SectionHeading } from "@/components/ui";

/** Security section block: signs the user out of every device, this one included. */
export default function SessionsBlock() {
  const signOutEverywhere = useSignOut({ everywhere: true });

  return (
    <Panel
      as="section"
      padding="attention"
      aria-labelledby="sessions-title"
      className="flex flex-col gap-attention-sm"
    >
      <SectionHeading id="sessions-title" title="Sessions" />
      <p>
        Sign out on every device where you are signed in, this one included. Use it if you signed in
        on a device you no longer use or don’t trust.
      </p>
      <Button
        className="self-start"
        disabled={signOutEverywhere.isPending}
        onClick={() => signOutEverywhere.mutate()}
      >
        {signOutEverywhere.isPending ? "Signing out…" : "Sign out of all devices"}
      </Button>
    </Panel>
  );
}
