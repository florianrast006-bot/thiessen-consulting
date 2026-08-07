"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { contactEmail } from "@/lib/site";

interface ContactFormProps {
  dict: Dictionary;
  locale: Locale;
}

type Status = "idle" | "submitting" | "fallback" | "error";

export default function ContactForm({ dict, locale }: ContactFormProps) {
  const { form } = dict.contact;
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;

    if (!formEl.reportValidity()) {
      return;
    }

    setStatus("submitting");

    const formData = new FormData(formEl);
    const payload = Object.fromEntries(
      Array.from(formData.entries()).map(([key, value]) => [key, String(value)])
    ) as Record<string, string>;

    try {
      const subject =
        locale === "de"
          ? `Projektanfrage von ${payload.name}`
          : `Project inquiry from ${payload.name}`;
      const body = [
        `${form.name.label}: ${payload.name}`,
        `${form.organization.label}: ${payload.organization || "-"}`,
        `${form.email.label}: ${payload.email}`,
        `${form.projectType.label}: ${payload.projectType || "-"}`,
        `${form.projectLocation.label}: ${payload.projectLocation || "-"}`,
        `${form.timeline.label}: ${payload.timeline || "-"}`,
        "",
        `${form.message.label}:`,
        payload.message,
      ].join("\n");

      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("fallback");
      formEl.reset();
    } catch {
      setStatus("error");
    }
  };

  const inputClasses =
    "w-full border border-line bg-white/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-primary focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
            {form.name.label}
          </label>
          <input id="name" name="name" type="text" required placeholder={form.name.placeholder} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="organization" className="mb-2 block text-sm font-medium text-ink">
            {form.organization.label}
          </label>
          <input id="organization" name="organization" type="text" placeholder={form.organization.placeholder} className={inputClasses} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
            {form.email.label}
          </label>
          <input id="email" name="email" type="email" required placeholder={form.email.placeholder} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="projectType" className="mb-2 block text-sm font-medium text-ink">
            {form.projectType.label}
          </label>
          <select id="projectType" name="projectType" className={inputClasses} defaultValue="">
            <option value="" disabled>
              —
            </option>
            {form.projectTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="projectLocation" className="mb-2 block text-sm font-medium text-ink">
            {form.projectLocation.label}
          </label>
          <input
            id="projectLocation"
            name="projectLocation"
            type="text"
            placeholder={form.projectLocation.placeholder}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="timeline" className="mb-2 block text-sm font-medium text-ink">
            {form.timeline.label}
          </label>
          <input id="timeline" name="timeline" type="text" placeholder={form.timeline.placeholder} className={inputClasses} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
          {form.message.label}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={form.message.placeholder}
          className={inputClasses}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="privacy"
          name="privacy"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 shrink-0 border-line text-primary focus:ring-primary"
        />
        <label htmlFor="privacy" className="text-sm text-ink-muted">
          {form.privacy}
        </label>
      </div>

      <div className="flex items-center gap-5">
        <button type="submit" disabled={status === "submitting"} className="btn-primary disabled:opacity-60">
          {form.submit}
        </button>
        {status === "fallback" && <p className="text-sm text-primary">{form.fallback}</p>}
        {status === "error" && <p className="text-sm text-copper-dark">{form.error}</p>}
      </div>
    </form>
  );
}
