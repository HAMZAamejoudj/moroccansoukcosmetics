"use client";

import { useState, type FormEvent } from "react";

const WEB3FORMS_KEY = "c99eab96-ac78-48f7-9029-56d5f16fe987";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState("Wholesale");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New ${inquiryType} Inquiry from ${name}`,
          from_name: "Moroccan Souk Cosmetics",
          name,
          email,
          phone,
          company,
          inquiry_type: inquiryType,
          message,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (data.success) {
        setSent(true);
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setMessage("");
      } else {
        setError(data.message ?? "Failed to send message. Please try again.");
      }
    } catch {
      setError("Network error. Please try again or contact us via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-(--color-line) bg-(--color-white) p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-(--color-ink)">
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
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
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-(--color-ink)">
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+212 ..."
            className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-(--color-ink)">
            Company / Brand
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-type" className="block text-sm font-medium text-(--color-ink)">
          Inquiry Type
        </label>
        <select
          id="contact-type"
          name="inquiry_type"
          value={inquiryType}
          onChange={(e) => setInquiryType(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-(--color-line) bg-(--color-ivory)/50 px-4 py-2.5 text-sm text-(--color-ink) focus:border-(--color-olive) focus:outline-none"
        >
          <option value="Wholesale">Wholesale (50+ pieces)</option>
          <option value="Private Label">Private Label (Custom Branding &amp; EU/US Labels)</option>
          <option value="Samples">Sample Request</option>
          <option value="General">General Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-(--color-ink)">
          Message / Project Details *
        </label>
        <textarea
          id="contact-message"
          name="message"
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
        disabled={submitting}
        className="w-full rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) transition-colors hover:bg-(--color-olive-dark) disabled:opacity-60"
      >
        {submitting ? "Sending..." : "Send Message"}
      </button>

      {sent && (
        <p className="rounded-xl bg-(--color-sand) px-4 py-3 text-sm font-medium text-(--color-olive)">
          Thank you! Your message has been sent. We will reply shortly.
        </p>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
