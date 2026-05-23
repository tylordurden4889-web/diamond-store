"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed");
      await signIn("credentials", { email, password, redirect: false });
      toast.success("Welcome to MAISON");
      router.replace("/account");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-4xl mb-2">Create account</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Get 10% off your first order and exclusive access to new drops.
      </p>

      <Button
        type="button"
        variant="outline"
        className="w-full mb-6"
        onClick={() => signIn("google", { callbackUrl: "/account" })}
      >
        Continue with Google
      </Button>

      <div className="flex items-center gap-3 mb-6 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        <span>or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <Label>Full name</Label>
          <Input required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Password</Label>
          <Input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
          <p className="text-[10px] text-muted-foreground mt-1">Minimum 8 characters</p>
        </div>
        <Button type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? "Creating..." : "Create Account"}
        </Button>
        <p className="text-[10px] text-muted-foreground">
          By creating an account you agree to our{" "}
          <Link href="/policies/terms" className="underline underline-offset-2">Terms</Link>{" "}
          and{" "}
          <Link href="/policies/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
        </p>
      </form>

      <p className="mt-8 text-sm text-center text-muted-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-foreground underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  );
}
