"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoNotice, setDemoNotice] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDemoNotice(false);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setError(null);
    // Placeholder for future eTanaad backend API authentication request
    setDemoNotice(true);
  }

  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center justify-center bg-surface px-4 py-16">
      <div className="w-full max-w-md rounded-[18px] border border-border-subtle bg-white p-7 shadow-sm sm:p-9">
        <div className="text-center">
          <div className="inline-flex justify-center">
            <Logo href="" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-navy">
            Welcome Back to eTanaad
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            Sign in to manage your shop, sales, and inventory.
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
            <strong>Frontend UI Ready:</strong> This login form is prepared to
            connect to the eTanaad backend authentication API. No live sign-in
            occurred.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="login-email"
              className="block text-sm font-medium text-navy"
            >
              Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@yourshop.com"
              className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-navy"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-[10px] border border-border-subtle px-3.5 py-2.5 text-sm text-navy outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="inline-flex items-center gap-2 text-text-secondary">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-border-subtle text-primary focus:ring-primary"
              />
              Remember me
            </label>

            <Link
              href="/contact"
              className="font-medium text-primary-dark hover:text-primary"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            <LogIn className="h-4 w-4" />
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-secondary">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-primary-dark hover:text-primary"
          >
            Start 14-Day Free Trial
          </Link>
        </p>
      </div>
    </section>
  );
}
