"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const interests = [
  "A wedding gown",
  "A veil or accessories",
  "Dress alterations",
  "Something else",
] as const;

const fieldClass =
  "w-full border-b border-espresso/20 bg-transparent px-0 py-3 text-[15px] text-espresso placeholder:text-muted/60 transition-colors focus:border-gold-deep focus:outline-none";
const labelClass =
  "block text-[11px] font-medium uppercase tracking-[0.24em] text-muted";

export default function AppointmentForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const date = String(data.get("date") ?? "").trim();
    const interest = String(data.get("interest") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const lines = [
      `Hello Peony Bridal, my name is ${name}.`,
      "I would like to book a bridal appointment.",
      interest ? `I am looking for: ${interest}.` : "",
      date ? `My wedding date is ${date}.` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean);

    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-sand bg-ivory p-6 shadow-[0_40px_70px_-50px_rgba(42,30,25,0.55)] sm:p-8 lg:p-10"
      aria-label="Send an appointment request on WhatsApp"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-deep">
        Appointment request
      </p>
      <h3 className="mt-3 font-serif text-3xl font-medium leading-tight text-espresso">
        Write to us on WhatsApp
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Fill in the form and tap the button. WhatsApp opens with your message ready to
        send to {site.phoneDisplay}.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Adaeze Okafor"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="date" className={labelClass}>
            Wedding date <span className="normal-case tracking-normal text-muted/70">(optional)</span>
          </label>
          <input id="date" name="date" type="date" className={fieldClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="interest" className={labelClass}>
            I am looking for
          </label>
          <select id="interest" name="interest" defaultValue={interests[0]} className={`${fieldClass} appearance-none pr-6`}>
            {interests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            required
            placeholder="Tell us about your wedding, your preferred day, or the style you love."
            className={`${fieldClass} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 inline-flex w-full items-center justify-center gap-2.5 bg-espresso px-7 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:bg-gold-deep sm:w-auto"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Send on WhatsApp
      </button>

      <p className="mt-4 text-xs text-muted" role="status" aria-live="polite">
        {sent
          ? "WhatsApp opened in a new tab with your message. If it did not open, tap the green WhatsApp button on this page."
          : "No payment and no account needed. We reply during opening hours."}
      </p>
    </form>
  );
}
