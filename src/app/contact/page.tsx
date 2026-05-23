"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success("Message sent");
      setSent(true);
    } catch {
      toast.error("Could not send message");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-tight py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
            Get in touch
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-balance mb-6">
            We'd love to hear from you.
          </h1>
          <p className="text-muted-foreground mb-10 max-w-md">
            Need help with sizing, an order, or a custom request? Our concierge team responds
            within a few hours, every day from 8am to 10pm.
          </p>

          <div className="space-y-5">
            <ContactItem icon={Mail} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
            <ContactItem icon={Phone} label="Phone" value={siteConfig.phone} href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} />
            <ContactItem
              icon={MessageCircle}
              label="WhatsApp"
              value={`+${siteConfig.whatsapp}`}
              href={`https://wa.me/${siteConfig.whatsapp}`}
            />
            <ContactItem icon={MapPin} label="Studio" value={siteConfig.address} />
          </div>
        </div>

        <div>
          {sent ? (
            <div className="border p-10 text-center">
              <p className="font-display text-3xl mb-3">Thank you.</p>
              <p className="text-sm text-muted-foreground">
                We've received your message and will reply shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6 border p-6 lg:p-10">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Subject (optional)</Label>
                <Input value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Message</Label>
                <Textarea rows={5} required value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
              </div>
              <Button type="submit" size="lg" disabled={loading} className="w-full">
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="h-10 w-10 border flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</p>
        <p className="text-sm mt-0.5">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block hover:opacity-80 transition-opacity">
      {content}
    </a>
  ) : (
    content
  );
}
