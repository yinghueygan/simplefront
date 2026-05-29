import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent mb-4">
            [ End Transmission ]
          </div>
          <h3 className="text-4xl md:text-5xl font-medium tracking-tight leading-[0.95]">
            Let's build something <br />
            <span className="italic font-light">precise</span>.
          </h3>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 mt-8 px-6 py-3 bg-foreground text-background text-xs font-mono uppercase tracking-widest hover:bg-accent transition-colors"
          >
            <span>Start Briefing</span>
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-widest space-y-3">
          <div className="text-muted-foreground">[ Index ]</div>
          <Link to="/" className="block hover:text-accent transition-colors">Home</Link>
          <Link to="/services" className="block hover:text-accent transition-colors">Services</Link>
          <Link to="/contact" className="block hover:text-accent transition-colors">Contact</Link>
        </div>

        <div className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest space-y-3">
          <div className="text-muted-foreground">[ Contact ]</div>
          <a href="mailto:hello@simplefrontstudio.com" className="block hover:text-accent transition-colors normal-case tracking-normal">
            hello@simplefrontstudio.com
          </a>
          <a href="tel:+60123456789" className="block hover:text-accent transition-colors">
            +60 12-345 6789
          </a>
          <div className="text-muted-foreground normal-case tracking-normal pt-2">
            Level 12, Menara Digital Hub<br />
            Petaling Jaya, Selangor, MY
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          <div>© 2026 SimpleFront Studio / Kuala Lumpur</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-foreground transition-colors">Facebook</a>
          </div>
          <div className="text-accent">● Status: Ready for Intake</div>
        </div>
      </div>
    </footer>
  );
}
