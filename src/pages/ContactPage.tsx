import { useState } from "react";
import { z } from "zod";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  GridBackdrop,
  CornerBrackets,
  RotatingBadge,
  Asterisk,
  VerticalRail,
  LiveTicker,
} from "@/components/ornaments";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const schema = z.object({
  fullName: z.string().trim().min(1, "Name required").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Valid email required").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  industry: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message required").max(2000),
});

const reasons = [
  "Simple Process",
  "Fast Delivery",
  "Affordable Pricing",
  "Professional Design",
  "Responsive Support",
];

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      fullName: fd.get("fullName"),
      company: fd.get("company"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      industry: fd.get("industry"),
      message: fd.get("message"),
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check your inputs.");
      return;
    }

    setSubmitting(true);
    // Frontend-only: open mail client with prefilled enquiry
    const body = encodeURIComponent(
      `Name: ${parsed.data.fullName}\nCompany: ${parsed.data.company ?? ""}\nPhone: ${parsed.data.phone ?? ""}\nIndustry: ${parsed.data.industry ?? ""}\n\n${parsed.data.message}`,
    );
    const subject = encodeURIComponent("Website Enquiry — SimpleFront Studio");
    window.location.href = `mailto:hello@simplefrontstudio.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      toast.success("Opening your email client…");
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 400);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <Toaster />

      {/* HERO */}
      <header className="relative pt-24 md:pt-32 pb-16 border-b border-border overflow-hidden">
        <div className="absolute inset-0 text-foreground/40 opacity-30 pointer-events-none">
          <GridBackdrop />
        </div>
        <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-10">
          <VerticalRail text="MODULE · 03 · CONTACT — OPEN FOR BRIEFS" />
        </div>
        <div className="hidden md:block absolute top-28 right-10 z-10 text-foreground/70">
          <RotatingBadge text="OPEN · FOR · BRIEFS · 2026 · " size={130} />
        </div>
        <Asterisk size={220} className="absolute -bottom-10 right-1/3 text-accent/10 pointer-events-none hidden md:block" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-6 animate-reveal">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em]">
              [ 03 / Contact ]
            </div>
            <LiveTicker />
          </div>
          <h1 className="text-6xl md:text-[10vw] leading-[0.9] font-black tracking-tighter uppercase mb-10 animate-reveal [animation-delay:100ms]">
            Start the<br />Briefing.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl animate-reveal [animation-delay:200ms]">
            Let's discuss your business website requirements. We respond within one working day.
          </p>
        </div>
      </header>

      {/* CONTACT GRID */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-px bg-border border border-border">
          {[
            { label: "Email", value: "hello@simplefrontstudio.com", href: "mailto:hello@simplefrontstudio.com" },
            { label: "Phone", value: "+60 12-345 6789", href: "tel:+60123456789" },
            { label: "WhatsApp", value: "+60 12-345 6789", href: "https://wa.me/60123456789" },
            { label: "Office Hours", value: "Mon–Fri · 9:00–18:00" },
          ].map((c) => (
            <div key={c.label} className="bg-background p-8 min-h-[180px] flex flex-col justify-between">
              <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em]">[ {c.label} ]</div>
              {c.href ? (
                <a href={c.href} className="text-xl font-medium tracking-tight hover:text-accent transition-colors break-all">
                  {c.value}
                </a>
              ) : (
                <span className="text-xl font-medium tracking-tight">{c.value}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* OFFICE + FORM */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Office */}
          <aside className="md:col-span-4">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-6">[ Office ]</div>
            <h2 className="text-3xl font-medium tracking-tight mb-4">Studio Address</h2>
            <address className="not-italic text-muted-foreground leading-relaxed mb-8">
              Level 12, Menara Digital Hub<br />
              Petaling Jaya, Selangor<br />
              Malaysia
            </address>

            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-4 mt-12">[ Why Businesses Choose Us ]</div>
            <ul className="space-y-2">
              {reasons.map((r) => (
                <li key={r} className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                  <span className="text-accent">✓</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Form */}
          <form onSubmit={onSubmit} className="relative md:col-span-8 border border-border bg-background p-8 md:p-12">
            <CornerBrackets size={20} className="absolute inset-0" />
            <div className="flex justify-between items-baseline mb-8">
              <h2 className="text-2xl font-medium tracking-tight">Send an Enquiry</h2>
              <span className="font-mono text-[10px] text-accent uppercase tracking-widest">[ Form 01 ]</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
              {[
                { name: "fullName", label: "Full Name", required: true, type: "text" },
                { name: "company", label: "Company Name", type: "text" },
                { name: "email", label: "Email Address", required: true, type: "email" },
                { name: "phone", label: "Phone Number", type: "tel" },
                { name: "industry", label: "Business Industry", type: "text" },
              ].map((f) => (
                <label key={f.name} className="bg-background p-4 flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    [ {f.label}{f.required ? " *" : ""} ]
                  </span>
                  <input
                    name={f.name}
                    type={f.type}
                    required={f.required}
                    maxLength={255}
                    className="bg-transparent border-0 outline-none text-base placeholder:text-muted-foreground/40 focus:text-accent transition-colors"
                    placeholder="—"
                  />
                </label>
              ))}
              <label className="bg-background p-4 flex flex-col gap-2 md:col-span-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">[ Message * ]</span>
                <textarea
                  name="message"
                  required
                  maxLength={2000}
                  rows={6}
                  className="bg-transparent border-0 outline-none text-base placeholder:text-muted-foreground/40 focus:text-accent transition-colors resize-none"
                  placeholder="Tell us about your business and what you need…"
                />
              </label>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 justify-between">
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">
                * Required fields
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-4 bg-foreground text-background text-xs font-mono uppercase tracking-[0.2em] hover:bg-accent transition-colors disabled:opacity-50 cursor-pointer"
              >
                {submitting ? "Sending…" : "Submit Enquiry →"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24 md:py-32 bg-foreground text-background overflow-hidden">
        <div className="absolute inset-0 text-background/30 opacity-40 pointer-events-none">
          <GridBackdrop />
        </div>
        <div className="hidden md:block absolute top-12 right-12 text-background/60 z-10">
          <RotatingBadge text="START · A · BRIEF · 14 · DAYS · RM · 1500 · " size={150} />
        </div>
        <Asterisk size={320} className="absolute -bottom-24 -right-24 text-accent/20 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-8">[ Ready to Start ]</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-[0.95] mb-10 max-w-3xl">
            We're ready when<br />you are.
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/60123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-accent text-white text-xs font-mono uppercase tracking-[0.2em] hover:brightness-110 transition-all"
            >
              WhatsApp Us →
            </a>
            <a
              href="mailto:hello@simplefrontstudio.com?subject=Quotation%20Request"
              className="px-8 py-4 border border-background/20 text-xs font-mono uppercase tracking-[0.2em] hover:border-background transition-all"
            >
              Request Quotation
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

export default ContactPage;
