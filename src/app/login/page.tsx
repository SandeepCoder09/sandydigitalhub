"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { signIn } from "next-auth/react";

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
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const notice = searchParams.get("registered") === "true"
    ? "Your account is ready. Sign in with the email and password you just chose."
    : "";

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError("");

    try {
      const response = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (!response?.ok || response?.error) {
        setError(response?.error === "CredentialsSignin"
          ? "Invalid email or password"
          : response?.error || "Invalid email or password");
        setIsLoading(false);
        return;
      }

      // Credentials are valid and session cookie is set.
      // Use client-side navigation to redirect to the dashboard.
      router.push(response.url?.includes('/admin') ? '/admin' : '/account');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
      setIsLoading(false);
    }
  }

  return (
    <UniverseAuthFrame mode="login">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="universe-auth-form" aria-busy={isLoading}>
              {notice && (
                <div className="universe-auth-success" role="status" aria-live="polite">
                  {notice}
                </div>
              )}
              {error && (
                <div className="universe-auth-error" role="alert">
                  {error}
                </div>
              )}

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="universe-auth-field">
                    <FormLabel className="universe-auth-label">Email address</FormLabel>
                    <FormControl>
                      <Input autoComplete="email" placeholder="you@example.com" type="email" className="universe-auth-input" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="universe-auth-field">
                    <div className="flex items-center justify-between">
                      <FormLabel className="universe-auth-label">Password</FormLabel>
                      <Link href="/forgot-password" className="universe-auth-forgot">
                        Forgot password?
                      </Link>
                    </div>
                    <FormControl>
                      <div className="relative">
                        <Input
                          placeholder="••••••••"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          className="universe-auth-input pr-12"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="universe-auth-toggle"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="universe-auth-submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </Form>

          <div className="universe-auth-switch">
            New around here?{" "}
            <Link href="/signup">
              Sign up
            </Link>
          </div>
    </UniverseAuthFrame>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="universe-auth-loading" role="status"><Loader2 className="animate-spin" size={20} /> Loading sign in…</div>}>
      <LoginForm />
    </Suspense>
  );
}
