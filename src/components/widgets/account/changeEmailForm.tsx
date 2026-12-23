"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { hasErrors } from "@/components/helpers/authValidations";
import { useNotifications } from "@/components/providers/notificationProvider";
import { useUser } from "@/components/providers/userProvider";
import { Button, Field, Input, Panel, SectionHeading } from "@/components/ui";
import RequestErrorAlert from "@/components/widgets/requestErrorAlert";
import { BffRoutes } from "@/config/bffRoutes";
import type { User } from "@/domain/entities/user";
import type ChangeEmailPayload from "@/lib/client/contracts/account/changeEmailPayload";
import BFFFetch, { FetchError } from "@/lib/client/fetch/bffFetch";
import { validateEmail } from "@/lib/shared/authValidation";

interface ChangeEmailFields {
  newEmail: string;
  password: string;
}

type ChangeEmailErrors = Partial<Record<keyof ChangeEmailFields, string>>;

const EMPTY_FORM: ChangeEmailFields = { newEmail: "", password: "" };

function validate(form: ChangeEmailFields, currentEmail: string): ChangeEmailErrors {
  const newEmail = form.newEmail.trim();

  return {
    newEmail:
      validateEmail(newEmail) ??
      (newEmail.toLowerCase() === currentEmail.toLowerCase()
        ? "The new email must differ from the current one."
        : undefined),
    password: form.password ? undefined : "Enter your password.",
  };
}

/** Security section block: changes the email and signs the user out of every other device. */
export default function ChangeEmailForm({ user }: { user: User }) {
  const { authUser } = useUser();
  const { notify } = useNotifications();
  const [form, setForm] = useState<ChangeEmailFields>(EMPTY_FORM);
  const [errors, setErrors] = useState<ChangeEmailErrors>({});

  const mutation = useMutation<User | null, FetchError, ChangeEmailPayload>({
    mutationFn: (data) =>
      BFFFetch<User | null, ChangeEmailPayload>({
        uri: BffRoutes.changeEmail,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: data,
      }),
    onSuccess: (updatedUser, { newEmail }) => {
      // Identity stores the email as sent, so the payload is a safe fallback when the BFF could not restore the user.
      authUser(updatedUser ?? { ...user, email: newEmail });
      setForm(EMPTY_FORM);
      notify({
        type: "notice",
        text: "Your email has been changed. You were signed out on your other devices.",
        durationMs: 8_000,
      });
    },
  });

  const update = (key: keyof ChangeEmailFields) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.reset();

    const nextErrors = validate(form, user.email);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    mutation.mutate({ newEmail: form.newEmail.trim(), password: form.password });
  };

  const describedBy = (key: keyof ChangeEmailFields) =>
    errors[key] ? `email-${key}-error` : undefined;

  return (
    <Panel
      as="section"
      padding="attention"
      aria-labelledby="change-email-title"
      className="flex flex-col gap-attention-sm"
    >
      <SectionHeading id="change-email-title" title="Change email" />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-related-lg">
        {mutation.error && (
          <RequestErrorAlert
            error={mutation.error}
            failureTitle="Email not changed"
            serverErrorText="We couldn’t reach the server, so your email was not changed. Please try again in a few minutes."
          />
        )}

        <p>
          Current email: <span className="font-semibold">{user.email}</span>
        </p>

        <div className="flex max-w-[480px] flex-col gap-related-md">
          <Field
            label="New email"
            htmlFor="email-newEmail"
            error={errors.newEmail}
            errorId="email-newEmail-error"
          >
            <Input
              id="email-newEmail"
              type="email"
              autoComplete="email"
              value={form.newEmail}
              onChange={update("newEmail")}
              invalid={Boolean(errors.newEmail)}
              aria-describedby={describedBy("newEmail")}
            />
          </Field>
          <Field
            label="Password"
            htmlFor="email-password"
            error={errors.password}
            errorId="email-password-error"
          >
            <Input
              id="email-password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={update("password")}
              invalid={Boolean(errors.password)}
              aria-describedby={describedBy("password")}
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
          {mutation.isPending ? "Changing email…" : "Change email"}
        </Button>
      </form>
    </Panel>
  );
}
