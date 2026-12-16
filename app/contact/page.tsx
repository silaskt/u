"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Mail, MapPin, Send } from "lucide-react";

type ContactForm = {
  name: string;
  email: string;
  preferredContact: "Email" | "Phone" | "WhatsApp" | "LinkedIn";
  contactInfo: string;
  subject: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  preferredContact: "Email",
  contactInfo: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent.");
      }

      setFeedback({ type: "success", message: result.message });
      setForm(initialForm);
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Your message could not be sent. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  function updateField<K extends keyof ContactForm>(field: K, value: ContactForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f1f3f8] text-slate-900">
      <div className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-cyan-700/[0.045] blur-[120px]" />
      <div className="relative mx-auto max-w-[1160px] px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-[#153a59]"
        >
          <ArrowLeft size={14} />
          Back to portfolio
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
        >
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#153a59]/75">
              Get in touch
            </p>
            <h1 className="mt-5 text-[clamp(3rem,7vw,6rem)] font-medium leading-[0.9] tracking-[-0.075em]">
              Let’s start
              <br />
              <span className="text-slate-400">a conversation.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-slate-600">
              Share a little about yourself and what you have in mind. Your
              message will be sent directly to my inbox.
            </p>

            <div className="mt-10 space-y-4 border-t border-slate-200 pt-6">
              <a
                href="mailto:9shila@gmail.com"
                className="group flex items-center gap-4 text-sm text-slate-700 transition-colors hover:text-[#153a59]"
              >
                <span                 className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#153a59]">
                  <Mail size={16} />
                </span>
                <span>9shila@gmail.com</span>
                <ArrowUpRight
                  size={14}
                  className="ml-auto opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#153a59]">
                  <MapPin size={16} />
                </span>
                Benue, Nigeria
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="border border-slate-200 bg-white/70 p-6 shadow-[0_12px_36px_rgba(15,23,42,0.04)] sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" required>
                <input
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Name"
                  className="contact-input"
                />
              </Field>
              <Field label="Email address" required>
                <input
                  autoComplete="email"
                  required
                  type="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@example.com"
                  className="contact-input"
                />
              </Field>
              <Field label="Preferred contact" required>
                <select
                  value={form.preferredContact}
                  onChange={(event) =>
                    updateField(
                      "preferredContact",
                      event.target.value as ContactForm["preferredContact"],
                    )
                  }
                  className="contact-input"
                >
                  <option>Email</option>
                  <option>Phone</option>
                  <option>WhatsApp</option>
                  <option>LinkedIn</option>
                </select>
              </Field>
              {form.preferredContact !== "Email" && (
                <Field label={`${form.preferredContact} details`} required>
                  <input
                    required
                    maxLength={300}
                    type={form.preferredContact === "LinkedIn" ? "url" : "text"}
                    value={form.contactInfo}
                    onChange={(event) =>
                      updateField("contactInfo", event.target.value)
                    }
                    placeholder={
                      form.preferredContact === "LinkedIn"
                        ? "https://linkedin.com/in/you"
                        : "Phone number"
                    }
                    className="contact-input"
                  />
                </Field>
              )}
              <Field label="Subject" required>
                <input
                  required
                  maxLength={200}
                  value={form.subject}
                  onChange={(event) => updateField("subject", event.target.value)}
                  placeholder="What would you like to discuss?"
                  className="contact-input"
                />
              </Field>
              <Field label="Message" required className="sm:col-span-2">
                <textarea
                  required
                  minLength={1}
                  maxLength={5000}
                  rows={6}
                  value={form.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  placeholder="Share the details..."
                  className="contact-input resize-y"
                />
              </Field>
            </div>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={[
                  "mt-5 border px-4 py-3 text-sm",
                  feedback.type === "success"
                    ? "border-emerald-700/20 bg-emerald-50 text-emerald-800"
                    : "border-red-700/20 bg-red-50 text-red-800",
                ].join(" ")}
              >
                {feedback.message}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-black px-5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#153a59] disabled:cursor-wait disabled:opacity-60"
            >
              {sending ? "Sending your message..." : "Send message"}
              <Send
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <p className="mt-4 text-center text-[11px] leading-5 text-slate-400">
              Your details are used only to respond to your message.
            </p>
          </form>
        </motion.div>
      </div>
    </main>
  );
}

function Field({
  label,
  required = false,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block space-y-2 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500 ${className}`}>
      {label}
      {required && <span className="ml-1 text-[#153a59]">*</span>}
      {children}
    </label>
  );
}
