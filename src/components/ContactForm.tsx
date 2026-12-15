"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/data/business";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Quote / Inquiry from ${name}${company ? ` (${company})` : ""}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}${company ? `\nCompany: ${company}` : ""}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-(--color-line) bg-(--color-white) p-6"
    >
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-(--color-ink)">
          Full Name *
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-(--color-ink)">
          Email *
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-company" className="block text-sm font-medium text-(--color-ink)">
          Company / Brand
        </label>
        <input
          id="contact-company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Optional"
          className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-(--color-ink)">
          Message / Project Details *
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Products, quantities (50+ pieces), packaging or private label needs..."
          className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) transition-colors hover:bg-(--color-olive-dark)"
      >
        Send Message
      </button>

      {sent && (
        <p className="text-xs text-(--color-olive)">
          Your email client should open with your message ready to send to {CONTACT.email}.
        </p>
      )}
    </form>
  );
}
