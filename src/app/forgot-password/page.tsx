"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { UniverseAuthFrame } from "@/components/universe/UniverseAuthFrame";

const formSchema = z.object({
  email: z.string().email({ message: "Enter a valid email address." }),
});

export default function ForgotPasswordPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "We couldn’t process that request. Please try again.");
      }

      setStatus("success");
      setMessage(
        data.message ||
          "If an account exists with this email, a password reset link will arrive shortly.",
      );
    } catch (error: unknown) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <UniverseAuthFrame mode="recovery">
      {status === "success" ? (
        <div className="universe-auth-result" role="status" aria-live="polite">
          <p>{message}</p>
          <Link href="/login" className="universe-button universe-button-primary">
            Back to sign in
          </Link>
        </div>
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="universe-auth-form">
            {status === "error" && (
              <div className="universe-auth-error" role="alert">{message}</div>
            )}

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="universe-auth-field">
                  <FormLabel className="universe-auth-label">Email address</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="email"
                      placeholder="you@example.com"
                      type="email"
                      className="universe-auth-input"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="universe-auth-submit" disabled={status === "loading"}>
              {status === "loading" ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending link…</>
              ) : (
                "Send reset link"
              )}
            </Button>
          </form>
        </Form>
      )}

      <div className="universe-auth-switch">
        Remember your password? <Link href="/login">Sign in</Link>
      </div>
    </UniverseAuthFrame>
  );
}
