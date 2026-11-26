"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { UserPlus } from "lucide-react";
import { Logo } from "@/components/Logo";

interface RegisterFormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const [form, setForm] = useState<RegisterFormState>({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [demoNotice, setDemoNotice] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDemoNotice(false);

    if (!form.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!form.businessName.trim()) {
      setError("Please enter your business or shop name.");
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
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError(null);
    // Placeholder for future eTanaad backend API registration request
    setDemoNotice(true);
  }

  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center justify-center bg-surface px-4 py-16">
      <div className="w-full max-w-lg rounded-[18px] border border-border-subtle bg-white p-7 shadow-sm sm:p-9">
        <div className="text-center">
          <div className="inline-flex justify-center">
            <Logo href="" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-navy">
            Create Your eTanaad Account
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            Start your 14-day free trial and organize your business in one place.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {demoNotice && (
          <div
            role="status"
            className="mt-5 rounded-[10px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <strong>Frontend UI Ready:</strong> Registration details passed
            frontend validation. Connect this form to the eTanaad backend API to
            create live accounts.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-fullName"
                className="block text-sm font-medium text-navy"
              >
                Full Name
              </label>
              <input
                id="reg-fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) =>
                  setForm({ ...form, fullName: e.target.value })
                }
                placeholder="e.g. Amina Hassan"
                className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <div>
              <label
                htmlFor="reg-businessName"
                className="block text-sm font-medium text-navy"
              >
                Business Name
              </label>
              <input
                id="reg-businessName"
                type="text"
                required
                value={form.businessName}
                onChange={(e) =>
                  setForm({ ...form, businessName: e.target.value })
                }
                placeholder="e.g. Baraka Mini-Mart"
                className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-medium text-navy"
              >
                Email
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@yourshop.com"
                className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <div>
              <label
                htmlFor="reg-phone"
                className="block text-sm font-medium text-navy"
              >
                Phone
              </label>
              <input
                id="reg-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+252 61 ..."
                className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-password"
                className="block text-sm font-medium text-navy"
              >
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                required
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="At least 8 characters"
                className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <div>
              <label
                htmlFor="reg-confirmPassword"
                className="block text-sm font-medium text-navy"
              >
                Confirm Password
              </label>
              <input
                id="reg-confirmPassword"
                type="password"
                required
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({ ...form, confirmPassword: e.target.value })
                }
                placeholder="Repeat password"
                className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            <UserPlus className="h-4 w-4" />
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary-dark hover:text-primary"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
