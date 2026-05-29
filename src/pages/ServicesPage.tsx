import { Link } from "react-router-dom";
import { useState } from "react";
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

const pages = [
  {
    n: "01",
    title: "Homepage",
    summary: "Introduce your business professionally with a modern landing page.",
    items: [
      "Company introduction",
      "Business highlights",
      "Call-to-action sections",
      "Testimonials",
      "Brand presentation",
    ],
  },
  {
    n: "02",
    title: "Services / Products",
    summary: "Showcase what you offer with clarity and structure.",
    items: [
      "Service listings",
      "Product showcase",
      "Pricing display",
      "Feature highlights",
      "Gallery section",
    ],
  },
  {
    n: "03",
    title: "Contact",
    summary: "Let customers reach you the way they prefer.",
    items: [
      "Contact form",
      "WhatsApp integration",
      "Google Maps",
      "Social media links",
      "Business information",
    ],
  },
];

const includes = [
  "Responsive Design",
  "Mobile Optimization",
  "Fast Loading Website",
  "Basic SEO Structure",
  "WhatsApp Button",
  "Google Maps Integration",
  "Social Media Integration",
  "Deployment Assistance",
];

const addons = [
  { name: "Additional Page", price: "RM 200 / page" },
  { name: "Logo Design", price: "RM 350" },
  { name: "Copywriting Assistance", price: "RM 300" },
  { name: "Multi-Language Website", price: "RM 500" },
  { name: "Hosting & Domain Setup", price: "RM 150" },
];

const faqs = [
  {
    q: "Do I need technical knowledge?",
    a: "No — we handle the design, build, and deployment end-to-end. You provide the content and brand details; we deliver the finished site.",
  },
  {
    q: "Will my website work on mobile?",
    a: "Yes. Every site is built mobile-first and tested across phones, tablets, and desktops.",
  },
  {
    q: "Can I add more pages later?",
    a: "Absolutely. Additional pages can be added at RM 200 per page anytime after launch.",
  },
  {
    q: "Do you provide hosting?",
    a: "We can assist with hosting and domain setup as an optional add-on (RM 150).",
  },
];

function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* HERO */}
      <header className="relative pt-24 md:pt-32 pb-16 border-b border-border overflow-hidden">
        <div className="absolute inset-0 text-foreground/40 opacity-30 pointer-events-none">
          <GridBackdrop />
        </div>
        <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-10">
          <VerticalRail text="MODULE · 02 · SERVICES — RM 1,500" />
        </div>
        <div className="hidden md:block absolute top-28 right-10 z-10 text-foreground/70">
          <RotatingBadge text="FIXED · PRICE · 03 · PAGES · 14 · DAYS · " size={130} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-6 animate-reveal">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em]">
              [ 02 / Services ]
            </div>
            <LiveTicker />
          </div>
          <h1 className="text-6xl md:text-[10vw] leading-[0.9] font-black tracking-tighter uppercase mb-10 animate-reveal [animation-delay:100ms]">
            The 1,500<br />Unit.
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 animate-reveal [animation-delay:200ms]">
            <p className="md:col-span-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              A complete 3-page business website designed to establish your online presence professionally — fixed price, no negotiation, no surprises.
            </p>
            <div className="relative md:col-start-9 md:col-span-4 font-mono text-[10px] uppercase tracking-widest space-y-2 border-t border-border pt-4">
              <CornerBrackets size={14} className="absolute -inset-2" />
              <div className="flex justify-between"><span className="text-muted-foreground">Pages</span><span>03 Informative</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Timeline</span><span>7 – 14 Days</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Revisions</span><span>02 Rounds</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Investment</span><span className="text-accent">RM 1,500</span></div>
            </div>
          </div>
        </div>
      </header>

      {/* INCLUDED PAGES */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            <div className="md:col-span-3 font-mono text-[10px] text-accent uppercase tracking-[0.3em]">[ Included Pages ]</div>
            <h2 className="md:col-span-9 text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              Three pages. <span className="italic font-light">One vision.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border">
            {pages.map((p) => (
              <div key={p.n} className="bg-background p-8 flex flex-col">
                <div className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-6">
                  <span>{p.n}</span>
                  <span className="text-accent">Included</span>
                </div>
                <h3 className="text-2xl font-medium tracking-tight mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">{p.summary}</p>
                <ul className="mt-auto space-y-2 border-t border-border pt-4">
                  {p.items.map((i) => (
                    <li key={i} className="flex items-baseline gap-3 text-sm">
                      <span className="font-mono text-[10px] text-accent">●</span>
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INCLUDES */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-6">[ Standard Inclusions ]</div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-[1.05]">
              Everything you need <span className="italic font-light">to launch.</span>
            </h2>
          </div>
          <ul className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
            {includes.map((item, i) => (
              <li key={item} className="flex items-center justify-between border-b border-border py-5 font-mono text-xs uppercase tracking-widest">
                <span className="flex items-center gap-4">
                  <span className="text-accent">[ {(i + 1).toString().padStart(2, "0")} ]</span>
                  <span>{item}</span>
                </span>
                <span className="text-accent">✓</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
              Optional Add-ons
              <span className="font-mono text-sm text-muted-foreground ml-3">[ A la carte ]</span>
            </h2>
          </div>
          <div className="border-t border-border">
            {addons.map((a) => (
              <div
                key={a.name}
                className="grid grid-cols-12 items-center border-b border-border py-6 hover:bg-secondary transition-colors group"
              >
                <span className="col-span-1 font-mono text-[10px] text-accent">+</span>
                <span className="col-span-7 md:col-span-8 text-lg md:text-xl font-medium tracking-tight group-hover:text-accent transition-colors">
                  {a.name}
                </span>
                <span className="col-span-4 md:col-span-3 text-right font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {a.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
          <div className="bg-background p-12">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-4">[ Standard Timeline ]</div>
            <div className="text-5xl md:text-6xl font-bold tracking-tighter">7–14<span className="text-muted-foreground"> Days</span></div>
            <p className="text-sm text-muted-foreground mt-4 max-w-xs">From kickoff to live deployment, with content provided on schedule.</p>
          </div>
          <div className="bg-background p-12">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-4">[ Revision Rounds ]</div>
            <div className="text-5xl md:text-6xl font-bold tracking-tighter">02<span className="text-muted-foreground"> Sessions</span></div>
            <p className="text-sm text-muted-foreground mt-4 max-w-xs">Two structured revision rounds included to fine-tune every detail.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-6">[ Frequently Asked ]</div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-[1.05]">
              Questions, <span className="italic font-light">answered.</span>
            </h2>
          </div>
          <div className="md:col-span-8 border-t border-border">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="border-b border-border">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex justify-between items-center py-6 text-left cursor-pointer group"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
                      <span className="text-lg md:text-xl font-medium tracking-tight group-hover:text-accent transition-colors">{f.q}</span>
                    </span>
                    <span className="font-mono text-accent text-xl">{open ? "–" : "+"}</span>
                  </button>
                  {open && (
                    <p className="pb-6 pl-10 text-muted-foreground leading-relaxed max-w-2xl animate-reveal">{f.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-32 bg-foreground text-background overflow-hidden">
        <div className="absolute inset-0 text-background/30 opacity-40 pointer-events-none">
          <GridBackdrop />
        </div>
        <div className="hidden md:block absolute top-12 right-12 text-background/60 z-10">
          <RotatingBadge text="ACQUIRE · SYSTEM · A-01 · " size={150} />
        </div>
        <Asterisk size={280} className="absolute -bottom-20 -right-20 text-accent/20 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-8">[ Acquire System ]</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-[0.95] mb-10 max-w-3xl">
            Let's build your<br />website.
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-white text-xs font-mono uppercase tracking-[0.2em] hover:brightness-110 transition-all"
          >
            Contact Studio →
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

export default ServicesPage;
