"use client";

import { useState } from "react";
import { services } from "@/content/services";
import styles from "./ContactForm.module.css";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      service: String(fd.get("service") || ""),
      message: String(fd.get("message") || "").trim(),
      company: String(fd.get("company") || ""), // honeypot
    };

    if (!payload.name || !payload.phone) {
      setStatus("error");
      setError("Please enter your name and phone number.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className={styles.success} role="status">
        <strong>Thanks — we got your request.</strong>
        <p>We&apos;ll call you back shortly. Need help right now? Just call us directly.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="name">Name *</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className={styles.field}>
        <label htmlFor="phone">Phone number *</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required />
      </div>

      <div className={styles.field}>
        <label htmlFor="service">Service needed</label>
        <select id="service" name="service" defaultValue="">
          <option value="">Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="other">Other / not sure</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message (optional)</label>
        <textarea id="message" name="message" rows={4} />
      </div>

      {/* Honeypot — hidden from humans */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && <p className={styles.error}>{error}</p>}

      <button type="submit" className="btn btn-brand" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Request a Free Quote"}
      </button>
    </form>
  );
}
