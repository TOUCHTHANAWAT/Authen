"use client";

import { useLoginForm } from "../../hooks/use-login-form";
import { TextField } from "../ui/text-field";
import { Button } from "../ui/button";
import { Alert } from "../ui/alert";
import { useTranslations } from "next-intl";

export function LoginForm() {
  const form = useLoginForm();
  const t = useTranslations("Login");
  const tError = useTranslations("Errors");

  return (
    <form onSubmit={form.onSubmit} className="space-y-5">
      <TextField
        id="email"
        label={t("email")}
        type="email"
        placeholder="name@example.com"
        autoComplete="email"
        value={form.email}
        onChange={(e) => form.setEmail(e.target.value)}
        required
      />

      <TextField
        id="password"
        label={t("password")}
        type="password"
        placeholder={t("passwordPlaceholder")}
        autoComplete="current-password"
        value={form.password}
        onChange={(e) => form.setPassword(e.target.value)}
        required
      />

      {form.error && <Alert> {tError(
        form.error === "INVALID_CREDENTIALS" ||
          form.error === "EMAIL_TAKEN"
          ? form.error
          : "UNKNOWN"
      )}</Alert>}

      <Button
        type="submit"
        loading={form.loading}
        loadingText={t("submitting")}
      >
        {t("submit")}
      </Button>
    </form>
  );
}