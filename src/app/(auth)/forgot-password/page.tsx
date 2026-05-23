"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setLoading(false);
    setSent(true);
    toast.success("Check your inbox");
  }

  if (sent) {
    return (
      <div>
        <h1 className="font-display text-4xl mb-3">Check your email</h1>
        <p className="text-sm text-muted-foreground mb-8">
          We've sent password reset instructions to <span className="text-foreground">{email}</span>.
          The link expires in 30 minutes.
        </p>
        <Button asChild variant="outline" size="lg" className="w-full">
          <Link href="/sign-in">Back to Sign In</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-4xl mb-2">Reset password</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Enter your email and we'll send you a link to reset your password.
      </p>
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <Button type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>
      <p className="mt-8 text-sm text-center text-muted-foreground">
        Remembered?{" "}
        <Link href="/sign-in" className="text-foreground underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  );
}
