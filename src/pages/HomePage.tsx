import { Link } from "react-router-dom";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  GridBackdrop,
  CornerBrackets,
  RotatingBadge,
  PageAnatomy,
  Asterisk,
  LiveTicker,
  VerticalRail,
} from "@/components/ornaments";
import heroStudio from "@/assets/hero-studio.jpg";
import portfolioWorkshop from "@/assets/portfolio-workshop.jpg";
import portfolioConsultancy from "@/assets/portfolio-consultancy.jpg";
import portfolioInterior from "@/assets/portfolio-interior.jpg";
import portfolioCafe from "@/assets/portfolio-cafe.jpg";

const portfolio = [
  { img: portfolioWorkshop, label: "Architecture / KL", code: "2024.01", name: "The Stone Workshop", sector: "Workshop & Studio" },
  { img: portfolioConsultancy, label: "Consultancy / Penang", code: "2023.12", name: "Alpha Strategy Group", sector: "Business Advisory" },
  { img: portfolioInterior, label: "Interiors / KL", code: "2024.03", name: "Modern Atelier", sector: "Interior Design" },
  { img: portfolioCafe, label: "Hospitality / PJ", code: "2024.02", name: "Roast & Grain", sector: "Cafe & Bistro" },
];

const process = [
  { n: "01", title: "Consultation", body: "Share your business details and requirements." },
  { n: "02", title: "Design & Build", body: "We design and develop your three-page system." },
  { n: "03", title: "Review", body: "Two structured revision rounds before finalization." },
  { n: "04", title: "Launch", body: "Deployment, basic SEO, WhatsApp wiring — live." },
];

const why = [
  { title: "Clean & Modern Design", body: "Professional layouts tailored for business presentation." },
  { title: "Mobile Responsive", body: "Optimized for desktop, tablet, and mobile devices." },
  { title: "Fast Delivery", body: "14-day turnaround with a streamlined process." },
  { title: "Transparent Pricing", body: "Fixed RM 1,500. No hidden costs, no surprises." },
];

const metrics = [
  { v: "14", u: "Days", l: "Avg. delivery" },
  { v: "03", u: "Pages", l: "Per package" },
  { v: "100%", u: "", l: "Mobile-first" },
  { v: "RM 1.5K", u: "", l: "Fixed fee" },
];

const testimonials = [
  {
    q: "They turned a vague brief into a website that actually looks like a brand. Quiet, confident, and incredibly fast.",
    name: "Lim Wei Jian",
    role: "Founder · Stone Workshop",
  },
  {
    q: "Fixed price was a relief. Two weeks later we had a site that finally matched the calibre of our consultancy.",
    name: "Aisyah Rahman",
    role: "Partner · Alpha Strategy",
  },
  {
    q: "The level of restraint and detail rivals studios charging ten times the fee. We refer everyone here.",
    name: "Daniel Tan",
    role: "Creative Director · Modern Atelier",
  },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* HERO — cinematic full-bleed */}
      <header className="relative min-h-[92vh] md:min-h-[100vh] flex flex-col justify-end overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <img
            src={heroStudio}
            alt="Premium minimalist studio interior with laptop"
            width={1920}
            height={1080}
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/30" />
          {/* blueprint grid overlay */}
          <div className="absolute inset-0 text-foreground/30">
            <GridBackdrop />
          </div>
        </div>

        {/* Top eyebrow row */}
        <div className="absolute top-20 md:top-24 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/70 animate-reveal">
            <span>[ Est. 2026 — Kuala Lumpur ]</span>
            <LiveTicker />
          </div>
        </div>

        {/* rotating stamp badge — top right */}
        <div className="hidden md:block absolute top-32 right-10 z-10 text-foreground/70">
          <RotatingBadge />
        </div>

        {/* vertical rail — left edge */}
        <div className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-10">
          <VerticalRail text="SYSTEM · A-01 · THREE PAGE ARCHITECTURE" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 md:pb-24 w-full">
          <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-6 animate-reveal">
            ◆ A high-fidelity web atelier
          </div>
          <h1 className="text-[16vw] md:text-[12vw] leading-[0.82] font-black tracking-tighter uppercase animate-reveal [animation-delay:120ms]">
            <span className="block">Quiet</span>
            <span className="block italic font-light tracking-tight">luxury,</span>
            <span className="block">on the web.</span>
          </h1>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end animate-reveal [animation-delay:240ms]">
            <p className="md:col-span-5 text-base md:text-lg leading-relaxed text-foreground/80 max-w-lg">
              We design fixed-price, three-page websites for workshops, consultants, and discerning SMEs across Malaysia. Considered typography. Editorial restraint. Nothing extra.
            </p>
            <div className="md:col-span-3 md:col-start-7 font-mono text-[10px] uppercase tracking-widest text-foreground/70">
              <div className="border-t border-foreground/20 pt-3 space-y-1.5">
                <div className="flex justify-between"><span>Pages</span><span className="text-foreground">03</span></div>
                <div className="flex justify-between"><span>Investment</span><span className="text-foreground">RM 1,500</span></div>
                <div className="flex justify-between"><span>Timeline</span><span className="text-foreground">14 Days</span></div>
              </div>
            </div>
            <div className="md:col-span-3 md:col-start-10 flex flex-col gap-3 items-start">
              <Link
                to="/services"
                className="group relative px-7 py-4 bg-foreground text-background text-xs font-mono uppercase tracking-[0.2em] overflow-hidden transition-all hover:bg-accent w-full text-center"
              >
                <span className="relative z-10">Explore the package →</span>
              </Link>
              <Link
                to="/contact"
                className="px-7 py-4 border border-foreground/30 text-xs font-mono uppercase tracking-[0.2em] hover:border-foreground hover:bg-foreground hover:text-background transition-all w-full text-center"
              >
                Start a brief
              </Link>
            </div>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-6 right-6 z-10 font-mono text-[10px] uppercase tracking-widest text-foreground/60 hidden md:flex flex-col items-center gap-3 animate-float">
          <span>Scroll</span>
          <span className="block w-px h-12 bg-foreground/40" />
        </div>
      </header>

      {/* METRICS BAR */}
      <section className="border-b border-border bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.l}
              className={`py-10 md:py-14 px-2 ${i !== metrics.length - 1 ? "md:border-r border-background/15" : ""} ${i < 2 ? "border-b md:border-b-0 border-background/15" : ""}`}
            >
              <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-3">[ 0{i + 1} ]</div>
              <div className="text-4xl md:text-6xl font-bold tracking-tighter">
                {m.v}
                {m.u && <span className="text-background/50 text-2xl md:text-3xl ml-2 font-mono uppercase tracking-widest">{m.u}</span>}
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-background/60">{m.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE — sectors served */}
      <section className="border-b border-border overflow-hidden py-5 bg-secondary/40">
        <div className="flex animate-marquee whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 gap-12 px-6">
              {["Workshops", "SMEs", "Startups", "Consultants", "Service Providers", "Interior Studios", "Cafés", "Clinics", "Boutique Brands"].map((s) => (
                <span key={s} className="flex items-center gap-12">
                  <span>{s}</span>
                  <Asterisk size={14} className="text-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ANATOMY — schematic of the system */}
      <section className="relative py-24 md:py-32 border-b border-border overflow-hidden">
        <div className="absolute inset-0 text-foreground/40 opacity-30">
          <GridBackdrop />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
            <div className="md:col-span-4">
              <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-4">
                [ Fig. 01 / Anatomy ]
              </div>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
                One system.<br />
                <span className="italic font-light">Three deliberate pages.</span>
              </h2>
            </div>
            <p className="md:col-span-7 md:col-start-6 text-muted-foreground text-base md:text-lg leading-relaxed self-end">
              Every SimpleFront engagement ships the same disciplined architecture — engineered for trust, legibility, and conversion. Nothing extra. Nothing missing.
            </p>
          </div>

          <div className="relative bg-background border border-border p-6 md:p-12">
            <CornerBrackets size={18} className="absolute inset-0" />
            <div className="text-foreground/80">
              <PageAnatomy />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 md:py-36 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em]">[ 00 / Manifesto ]</div>
            <div className="mt-6 hidden md:block w-12 h-px bg-accent" />
          </div>
          <div className="md:col-span-9">
            <h2 className="text-3xl md:text-6xl font-medium tracking-tight leading-[1.02] mb-10">
              Websites that quietly <span className="italic font-light">earn trust</span>
              <br />— at the speed of business.
            </h2>
            <p className="text-muted-foreground text-base md:text-xl max-w-3xl leading-relaxed">
              We build informative frontend websites for businesses that need a credible, modern online presence without the weight of a custom system. Restrained design. Considered typography. Delivered fast, priced flat.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED CASE — split editorial */}
      <section className="border-b border-border bg-foreground text-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 order-2 md:order-1">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-6">[ Featured · 2024.03 ]</div>
            <h3 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] mb-6">
              Modern Atelier<br /><span className="italic font-light text-background/70">An interior studio's quiet debut.</span>
            </h3>
            <p className="text-background/70 leading-relaxed mb-8 max-w-md">
              Three pages. Editorial typography. A reservation flow that feels like a handshake. Delivered in eleven days.
            </p>
            <div className="grid grid-cols-3 gap-4 font-mono text-[10px] uppercase tracking-widest text-background/60 border-t border-background/15 pt-6">
              <div><div className="text-background text-base mb-1">11d</div>Build</div>
              <div><div className="text-background text-base mb-1">03</div>Pages</div>
              <div><div className="text-background text-base mb-1">A+</div>Lighthouse</div>
            </div>
          </div>
          <div className="md:col-span-7 order-1 md:order-2 relative">
            <div className="aspect-[5/4] overflow-hidden">
              <img
                src={portfolioInterior}
                alt="Modern Atelier — featured case"
                width={1024}
                height={820}
                loading="lazy"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 hover:scale-[1.02]"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden md:block bg-background text-foreground px-5 py-3 font-mono text-[10px] uppercase tracking-widest">
              Case · 03 / 04
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-between items-end mb-16 gap-4">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              The <span className="italic font-light">discipline</span><br />behind every build.
            </h2>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.3em]">[ 04 Principles ]</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-border border border-border">
            {why.map((w, i) => (
              <div key={w.title} className="group bg-background p-8 min-h-[260px] flex flex-col hover:bg-secondary/60 transition-colors">
                <div className="font-mono text-[10px] text-accent mb-8 tracking-widest">0{i + 1} /</div>
                <h3 className="text-xl font-medium tracking-tight mb-4 group-hover:text-accent transition-colors">{w.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-auto">{w.body}</p>
                <div className="mt-6 h-px w-8 bg-accent transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-3">
              <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em]">[ Workflow ]</div>
            </div>
            <h2 className="md:col-span-9 text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              From brief to launch<br />in <span className="italic font-light">fourteen days.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-border border-y border-border">
            {process.map((p) => (
              <div key={p.n} className="bg-background p-8 flex flex-col gap-4 min-h-[220px]">
                <div className="font-mono text-xs text-accent">{p.n}</div>
                <div className="text-xl md:text-2xl font-medium tracking-tight">{p.title}</div>
                <div className="text-sm text-muted-foreground leading-relaxed">{p.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16 flex-wrap gap-4">
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              Selected <span className="italic font-light">work.</span>
            </h2>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-[0.3em]">[ Index 01–04 ]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border">
            {portfolio.map((p) => (
              <article key={p.name} className="group bg-background p-6 md:p-8 flex flex-col">
                <div className="flex justify-between font-mono text-[10px] uppercase text-muted-foreground mb-4">
                  <span>{p.label}</span>
                  <span>{p.code}</span>
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-6 flex justify-between items-end">
                  <div>
                    <div className="text-xl md:text-2xl font-medium tracking-tight">{p.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{p.sector}</div>
                  </div>
                  <span className="font-mono text-xs text-accent opacity-0 group-hover:opacity-100 transition-opacity">View System →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 border-b border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-3 font-mono text-[10px] text-accent uppercase tracking-[0.3em]">[ Words ]</div>
            <h2 className="md:col-span-9 text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">
              Trusted by founders who <span className="italic font-light">notice the details.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border">
            {testimonials.map((t, i) => (
              <figure key={t.name} className="bg-background p-8 md:p-10 flex flex-col">
                <div className="font-mono text-[10px] text-accent uppercase tracking-widest mb-6">0{i + 1} / Testimonial</div>
                <blockquote className="text-lg md:text-xl leading-snug tracking-tight font-medium mb-8 flex-1">
                  <span className="text-accent">“</span>
                  {t.q}
                  <span className="text-accent">”</span>
                </blockquote>
                <figcaption className="border-t border-border pt-4 font-mono text-[11px] uppercase tracking-widest">
                  <div>{t.name}</div>
                  <div className="text-muted-foreground mt-1">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 md:py-40 bg-foreground text-background overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]">
          <img src={heroStudio} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 text-background/20">
          <GridBackdrop />
        </div>
        <div className="hidden md:block absolute top-12 right-12 text-background/80">
          <RotatingBadge text="START · A · BRIEF · 14 · DAYS · RM · 1500 · " />
        </div>
        <div className="absolute -bottom-20 -right-20 text-accent/40">
          <Asterisk size={320} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="font-mono text-[10px] text-accent uppercase tracking-[0.3em] mb-8">[ Initiate Project ]</div>
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.9] mb-12">
              Let's build<br />
              <span className="italic font-light">something quietly extraordinary.</span>
            </h2>
            <p className="text-background/70 max-w-lg mb-12 leading-relaxed text-lg">
              One package. Fixed price. Fourteen days. We take two new briefs each month — secure yours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="px-10 py-5 bg-accent text-white text-xs font-mono uppercase tracking-[0.2em] hover:brightness-110 transition-all"
              >
                Start a brief →
              </Link>
              <Link
                to="/services"
                className="px-10 py-5 border border-background/25 text-xs font-mono uppercase tracking-[0.2em] hover:border-background hover:bg-background hover:text-foreground transition-all"
              >
                See what's included
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

export default HomePage;
