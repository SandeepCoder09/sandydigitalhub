"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UniverseAuthFrame } from "@/components/universe/UniverseAuthFrame";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) {
      setStatus("error");
      setMessage("This reset link is missing its token. Request a new link to continue.");
      return;
    }

    if (password.length < 8) {
      setStatus("error");
      setMessage("Use at least 8 characters for your new password.");
      return;
    }

    if (password !== confirmPassword) {
      setStatus("error");
      setMessage("Those passwords don’t match yet.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "We couldn’t reset your password. Request a new link and try again.");
      }

      setStatus("success");
      setMessage(data.message || "Your password has been updated.");
    } catch (error: unknown) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <>
      {status === "success" ? (
        <div className="universe-auth-result" role="status" aria-live="polite">
          <p><CheckCircle2 size={18} aria-hidden="true" />{message}</p>
          <Link href="/login" className="universe-button universe-button-primary">Back to sign in</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="universe-auth-form">
          {status === "error" && (
            <div className="universe-auth-error" role="alert">
              <AlertCircle size={16} aria-hidden="true" /> <span>{message}</span>
            </div>
          )}

          <div className="universe-auth-field">
            <label className="universe-auth-label" htmlFor="new-password">New password</label>
            <div className="relative">
              <Input
                id="new-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="universe-auth-input pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="universe-auth-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="universe-auth-field">
            <label className="universe-auth-label" htmlFor="confirm-password">Confirm password</label>
            <div className="relative">
              <Input
                id="confirm-password"
                type={showConfirmation ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Enter it once more"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="universe-auth-input pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmation((visible) => !visible)}
                className="universe-auth-toggle"
                aria-label={showConfirmation ? "Hide confirmation" : "Show confirmation"}
              >
                {showConfirmation ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button type="submit" className="universe-auth-submit" disabled={status === "loading"}>
            {status === "loading" ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Updating password…</>
            ) : (
              "Update password"
            )}
          </Button>
        </form>
      )}

      <div className="universe-auth-switch">
        Remember your password? <Link href="/login">Sign in</Link>
      </div>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <UniverseAuthFrame mode="reset">
      <Suspense fallback={<div className="universe-auth-loading" role="status"><Loader2 className="animate-spin" size={20} /> Loading reset link…</div>}>
        <ResetPasswordForm />
      </Suspense>
    </UniverseAuthFrame>
  );
}
