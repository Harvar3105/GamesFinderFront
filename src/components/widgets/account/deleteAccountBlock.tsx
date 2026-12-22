"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useNotifications } from "@/components/providers/notificationProvider";
import { useUser } from "@/components/providers/userProvider";
import { Button, Checkbox, Field, Input, Panel } from "@/components/ui";
import RequestErrorAlert from "@/components/widgets/requestErrorAlert";
import { BffRoutes } from "@/config/bffRoutes";
import { NavPages } from "@/config/navPages";
import type DeleteAccountPayload from "@/lib/client/contracts/account/deleteAccountPayload";
import BFFFetch, { FetchError } from "@/lib/client/fetch/bffFetch";

/**
 * Security section block: deletes the account and all its data. Not for administrators and managers: the page
 * does not render it for them, and the BFF refuses the request.
 */
export default function DeleteAccountBlock() {
  const router = useRouter();
  const { logout } = useUser();
  const { notify } = useNotifications();
  const [password, setPassword] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [passwordError, setPasswordError] = useState<string>();

  const mutation = useMutation<unknown, FetchError, DeleteAccountPayload>({
    mutationFn: (data) =>
      BFFFetch<unknown, DeleteAccountPayload>({
        uri: BffRoutes.deleteAccount,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
      }),
    onSuccess: () => {
      logout();
      router.replace(NavPages.home);
      notify({ type: "notice", text: "Your account has been deleted.", durationMs: 8_000 });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.reset();

    const error = password ? undefined : "Enter your password.";
    setPasswordError(error);
    if (error || !confirmed) return;

    mutation.mutate({ password });
  };

  return (
    <Panel
      as="section"
      padding="attention"
      aria-labelledby="delete-account-title"
      className="flex flex-col gap-attention-sm border-2 border-error"
    >
      <h2 id="delete-account-title" className="typo-h2 text-error">
        Delete account
      </h2>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-related-lg">
        {mutation.error && (
          <RequestErrorAlert
            error={mutation.error}
            failureTitle="Account not deleted"
            serverErrorText="We couldn’t reach the server, so your account was not deleted. Please try again in a few minutes."
          />
        )}

        <p>
          Your account, profile picture, preferences and wishlist will be deleted permanently, and
          you will be signed out on every device. This cannot be undone.
        </p>

        <div className="flex max-w-[480px] flex-col gap-related-md">
          <Field
            label="Password"
            htmlFor="delete-password"
            error={passwordError}
            errorId="delete-password-error"
          >
            <Input
              id="delete-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              invalid={Boolean(passwordError)}
              aria-describedby={passwordError ? "delete-password-error" : undefined}
            />
          </Field>
          <Checkbox
            label="I understand that this cannot be undone."
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
          />
        </div>

        <Button
          type="submit"
          variant="danger"
          className="self-start"
          disabled={!confirmed || mutation.isPending}
        >
          {mutation.isPending ? "Deleting account…" : "Delete account"}
        </Button>
      </form>
    </Panel>
  );
}
