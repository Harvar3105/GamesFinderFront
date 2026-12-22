"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { hasErrors } from "@/components/helpers/authValidations";
import { useNotifications } from "@/components/providers/notificationProvider";
import { Button, Field, Input, Panel, SectionHeading } from "@/components/ui";
import RequestErrorAlert from "@/components/widgets/requestErrorAlert";
import { BffRoutes } from "@/config/bffRoutes";
import type ChangePasswordPayload from "@/lib/client/contracts/account/changePasswordPayload";
import BFFFetch, { FetchError } from "@/lib/client/fetch/bffFetch";
import { PASSWORD_REQUIREMENTS } from "@/lib/shared/authValidation";

interface ChangePasswordFields {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

type ChangePasswordErrors = Partial<Record<keyof ChangePasswordFields, string>>;

const EMPTY_FORM: ChangePasswordFields = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

function validate(form: ChangePasswordFields): ChangePasswordErrors {
  return {
    currentPassword: form.currentPassword ? undefined : "Enter your current password.",
    newPassword: !form.newPassword
      ? "Enter a new password."
      : form.newPassword === form.currentPassword
        ? "The new password must differ from the current one."
        : undefined,
    confirmPassword:
      form.newPassword && form.newPassword !== form.confirmPassword
        ? "Passwords don’t match."
        : undefined,
  };
}

/** Security section block: changes the password and signs the user out of every other device. */
export default function ChangePasswordForm() {
  const { notify } = useNotifications();
  const [form, setForm] = useState<ChangePasswordFields>(EMPTY_FORM);
  const [errors, setErrors] = useState<ChangePasswordErrors>({});

  const mutation = useMutation<unknown, FetchError, ChangePasswordPayload>({
    mutationFn: (data) =>
      BFFFetch<unknown, ChangePasswordPayload>({
        uri: BffRoutes.changePassword,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
      }),
    onSuccess: () => {
      setForm(EMPTY_FORM);
      notify({
        type: "notice",
        text: "Your password has been changed. You were signed out on your other devices.",
        durationMs: 8_000,
      });
    },
  });

  const update = (key: keyof ChangePasswordFields) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.reset();

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    mutation.mutate({ currentPassword: form.currentPassword, newPassword: form.newPassword });
  };

  const describedBy = (key: keyof ChangePasswordFields, extra?: string) =>
    [errors[key] ? `password-${key}-error` : undefined, extra].filter(Boolean).join(" ") ||
    undefined;

  return (
    <Panel
      as="section"
      padding="attention"
      aria-labelledby="change-password-title"
      className="flex flex-col gap-attention-sm"
    >
      <SectionHeading id="change-password-title" title="Change password" />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-related-lg">
        {mutation.error && (
          <RequestErrorAlert
            error={mutation.error}
            failureTitle="Password not changed"
            serverErrorText="We couldn’t reach the server, so your password was not changed. Please try again in a few minutes."
          />
        )}

        <div className="flex max-w-[480px] flex-col gap-related-md">
          <Field
            label="Current password"
            htmlFor="password-currentPassword"
            error={errors.currentPassword}
            errorId="password-currentPassword-error"
          >
            <Input
              id="password-currentPassword"
              type="password"
              autoComplete="current-password"
              value={form.currentPassword}
              onChange={update("currentPassword")}
              invalid={Boolean(errors.currentPassword)}
              aria-describedby={describedBy("currentPassword")}
            />
          </Field>
          <Field
            label="New password"
            htmlFor="password-newPassword"
            hint={PASSWORD_REQUIREMENTS}
            hintId="password-newPassword-hint"
            error={errors.newPassword}
            errorId="password-newPassword-error"
          >
            <Input
              id="password-newPassword"
              type="password"
              autoComplete="new-password"
              value={form.newPassword}
              onChange={update("newPassword")}
              invalid={Boolean(errors.newPassword)}
              aria-describedby={describedBy("newPassword", "password-newPassword-hint")}
            />
          </Field>
          <Field
            label="Repeat new password"
            htmlFor="password-confirmPassword"
            error={errors.confirmPassword}
            errorId="password-confirmPassword-error"
          >
            <Input
              id="password-confirmPassword"
              type="password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={update("confirmPassword")}
              invalid={Boolean(errors.confirmPassword)}
              aria-describedby={describedBy("confirmPassword")}
            />
          </Field>
        </div>

        <p className="typo-small">
          You will stay signed in here and be signed out on your other devices.
        </p>

        <Button
          type="submit"
          variant="primary"
          className="self-start"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Changing password…" : "Change password"}
        </Button>
      </form>
    </Panel>
  );
}
