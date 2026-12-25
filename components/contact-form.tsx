"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
      setMessage(data.message || "Thank you — your message has been received.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Unable to send message right now.");
    }
  }

  const emailConfigured = site.contact.email && site.contact.email !== "TBD";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="name">Full name</label>
          <input className="field-input" id="name" name="name" required minLength={2} maxLength={120} autoComplete="name" />
        </div>
        <div>
          <label className="field-label" htmlFor="phone">Phone number</label>
          <input className="field-input" id="phone" name="phone" required autoComplete="tel" placeholder="Including country code" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="email">Email address</label>
          <input className="field-input" id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div>
          <label className="field-label" htmlFor="subject">Subject</label>
          <select className="field-input" id="subject" name="subject" defaultValue="Reservation enquiry">
            <option>Reservation enquiry</option>
            <option>Availability question</option>
            <option>Special arrangement</option>
            <option>Airport transfer</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="message">Message</label>
        <textarea className="field-input !min-h-[140px] py-3" id="message" name="message" required minLength={10} maxLength={2000} placeholder="Tell us your dates, number of guests, or any questions..." />
      </div>
      {status !== "idle" && message && (
        <div className={`form-message ${status === "success" ? "success" : status === "error" ? "error" : "info"}`} role="status">
          {message}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>
        {emailConfigured && (
          <a href={`mailto:${site.contact.email}`} className="text-[14px] text-[#3a3a37] underline underline-offset-4">Or email us directly</a>
        )}
      </div>
    </form>
  );
}
