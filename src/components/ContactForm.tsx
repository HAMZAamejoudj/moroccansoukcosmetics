"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  if (!WEB3FORMS_KEY) {
    return (
      <div className="rounded-2xl border border-(--color-line) bg-(--color-sand)/50 p-6 text-sm text-(--color-ink-soft)">
        {t("formUnavailable")}
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", WEB3FORMS_KEY as string);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      setStatus(json.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p className="rounded-2xl border border-(--color-olive)/30 bg-(--color-olive)/5 p-6 text-sm text-(--color-olive)">{t("formSuccess")}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder={t("formName")} className="rounded-xl border border-(--color-line) px-4 py-3 text-sm" />
        <input name="email" type="email" required placeholder={t("formEmail")} className="rounded-xl border border-(--color-line) px-4 py-3 text-sm" />
        <input name="company" placeholder={t("formCompany")} className="rounded-xl border border-(--color-line) px-4 py-3 text-sm" />
        <input name="country" placeholder={t("formCountry")} className="rounded-xl border border-(--color-line) px-4 py-3 text-sm" />
      </div>
      <input name="products" placeholder={t("formProducts")} className="w-full rounded-xl border border-(--color-line) px-4 py-3 text-sm" />
      <input name="packaging" placeholder={t("formPackaging")} className="w-full rounded-xl border border-(--color-line) px-4 py-3 text-sm" />
      <textarea name="message" required rows={5} placeholder={t("formMessage")} className="w-full rounded-xl border border-(--color-line) px-4 py-3 text-sm" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark) disabled:opacity-60"
      >
        {status === "sending" ? t("formSending") : t("formSubmit")}
      </button>
      {status === "error" && (
        <p className="text-sm text-(--color-terracotta)">{t("formUnavailable")}</p>
      )}
    </form>
  );
}
