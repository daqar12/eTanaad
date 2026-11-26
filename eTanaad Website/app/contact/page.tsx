"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

// Easily configurable contact placeholders
const CONTACT_CONFIG = {
  email: "hello@etanaad.example",
  phoneDisplay: "+252 61 000 0000",
  whatsappNumber: "252610000000", // Digits only for wa.me link
  location: "Mogadishu & Hargeisa (Placeholder)",
};

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedDemo, setSubmittedDemo] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmittedDemo(false);

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.phone.trim() || form.phone.trim().length < 6) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!form.subject.trim()) {
      setError("Please enter a subject for your message.");
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setError("Please write a message of at least 10 characters.");
      return;
    }

    setError(null);
    setSubmittedDemo(true);
  }

  const whatsappUrl = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello eTanaad team, I would like to learn more about eTanaad."
  )}`;

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Get in Touch With eTanaad"
          description="Have questions about plans, features, or onboarding your shop? Reach out using the form or WhatsApp."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Information */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[16px] border border-border-subtle bg-white p-7">
              <h2 className="text-xl font-bold text-navy">
                Contact Information
              </h2>
              <p className="mt-2 text-sm text-text-secondary">
                Placeholder contact details below can be updated directly in{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-navy">
                  app/contact/page.tsx
                </code>
                .
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-emerald-50 text-primary">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy">Email</p>
                    <p className="text-text-secondary">
                      {CONTACT_CONFIG.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-emerald-50 text-primary">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy">Phone</p>
                    <p className="text-text-secondary">
                      {CONTACT_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-emerald-50 text-primary">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy">Location</p>
                    <p className="text-text-secondary">
                      {CONTACT_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-border-subtle pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[16px] border border-border-subtle bg-white p-7 sm:p-8"
            >
              <h2 className="text-xl font-bold text-navy">Send a Message</h2>
              <p className="mt-1 text-sm text-text-secondary">
                Fill out the form below and we will review your inquiry.
              </p>

              {error && (
                <div
                  role="alert"
                  className="mt-5 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              {submittedDemo && (
                <div
                  role="status"
                  className="mt-5 rounded-[10px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
                >
                  <strong>Frontend Demo Notice:</strong> Validation passed, but
                  this website is not connected to a backend email service yet.
                  No message was actually delivered.
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-navy"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    placeholder="e.g. Mohamed Abdi"
                    className="mt-1.5 w-full rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-navy"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-navy"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+252 61 ..."
                    className="mt-1.5 w-full rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-navy"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="Pricing, Demo, Support..."
                    className="mt-1.5 w-full rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-navy"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us about your shop or question..."
                  className="mt-1.5 w-full rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
