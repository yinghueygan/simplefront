import { useEffect, useState } from "react";

/* Subtle blueprint grid background — pure SVG */
export function GridBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="sf-grid" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M 56 0 L 0 0 0 56" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
        <pattern id="sf-grid-fine" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M 14 0 L 0 0 0 14" fill="none" stroke="currentColor" strokeWidth="0.25" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sf-grid-fine)" opacity="0.35" />
      <rect width="100%" height="100%" fill="url(#sf-grid)" opacity="0.6" />
    </svg>
  );
}

/* Decorative corner brackets — frame any container */
export function CornerBrackets({ size = 22, className = "" }: { size?: number; className?: string }) {
  const s = `${size}px`;
  const C = ({ pos }: { pos: string }) => (
    <span
      className={`absolute ${pos} border-foreground/60`}
      style={{
        width: s,
        height: s,
        borderTopWidth: pos.includes("top") ? 1 : 0,
        borderBottomWidth: pos.includes("bottom") ? 1 : 0,
        borderLeftWidth: pos.includes("left") ? 1 : 0,
        borderRightWidth: pos.includes("right") ? 1 : 0,
      }}
    />
  );
  return (
    <div className={`pointer-events-none ${className}`}>
      <C pos="top-0 left-0" />
      <C pos="top-0 right-0" />
      <C pos="bottom-0 left-0" />
      <C pos="bottom-0 right-0" />
    </div>
  );
}

/* Rotating circular stamp badge */
export function RotatingBadge({
  text = "BOUTIQUE • WEB • ATELIER • EST • 2026 • ",
  size = 140,
}: {
  text?: string;
  size?: number;
}) {
  const chars = text.split("");
  const radius = size / 2 - 12;
  return (
    <div
      className="relative animate-[spin_24s_linear_infinite]"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
        <circle cx={size / 2} cy={size / 2} r={radius - 8} fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.25" />
        {chars.map((c, i) => {
          const angle = (360 / chars.length) * i - 90;
          const rad = (angle * Math.PI) / 180;
          const x = size / 2 + Math.cos(rad) * (radius - 4);
          const y = size / 2 + Math.sin(rad) * (radius - 4);
          return (
            <text
              key={i}
              x={x}
              y={y}
              fontSize="9"
              fontFamily="var(--font-mono)"
              fill="currentColor"
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${angle + 90}, ${x}, ${y})`}
              style={{ letterSpacing: "0.15em" }}
            >
              {c}
            </text>
          );
        })}
        {/* center mark */}
        <g stroke="currentColor" strokeWidth="0.8">
          <line x1={size / 2 - 6} y1={size / 2} x2={size / 2 + 6} y2={size / 2} />
          <line x1={size / 2} y1={size / 2 - 6} x2={size / 2} y2={size / 2 + 6} />
        </g>
      </svg>
    </div>
  );
}

/* Page anatomy diagram — schematic of the 3-page system */
export function PageAnatomy() {
  return (
    <svg viewBox="0 0 600 360" className="w-full h-auto" aria-hidden>
      <defs>
        <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill="currentColor" opacity="0.35" />
        </pattern>
      </defs>
      <g stroke="currentColor" fill="none" strokeWidth="0.75">
        {/* page 1 */}
        <g>
          <rect x="30" y="60" width="150" height="220" />
          <rect x="44" y="74" width="122" height="60" fill="url(#dots)" />
          <line x1="44" y1="150" x2="166" y2="150" />
          <line x1="44" y1="162" x2="140" y2="162" />
          <line x1="44" y1="174" x2="120" y2="174" />
          <rect x="44" y="200" width="56" height="40" />
          <rect x="110" y="200" width="56" height="40" />
          <text x="30" y="50" fontSize="9" fontFamily="var(--font-mono)" fill="currentColor" style={{ letterSpacing: "0.2em" }}>
            01 · HOME
          </text>
          <text x="30" y="296" fontSize="8" fontFamily="var(--font-mono)" fill="currentColor" opacity="0.55">
            Hero · Brand · Proof
          </text>
        </g>
        {/* connector */}
        <path d="M 180 170 Q 210 170 225 170" strokeDasharray="2 3" />
        <circle cx="225" cy="170" r="2" fill="currentColor" />

        {/* page 2 */}
        <g>
          <rect x="225" y="60" width="150" height="220" />
          <rect x="239" y="74" width="122" height="34" />
          <line x1="239" y1="124" x2="361" y2="124" />
          <rect x="239" y="138" width="58" height="58" fill="url(#dots)" />
          <rect x="303" y="138" width="58" height="58" />
          <line x1="239" y1="212" x2="361" y2="212" />
          <line x1="239" y1="224" x2="330" y2="224" />
          <line x1="239" y1="236" x2="310" y2="236" />
          <rect x="239" y="250" width="80" height="22" />
          <text x="225" y="50" fontSize="9" fontFamily="var(--font-mono)" fill="currentColor" style={{ letterSpacing: "0.2em" }}>
            02 · SERVICE
          </text>
          <text x="225" y="296" fontSize="8" fontFamily="var(--font-mono)" fill="currentColor" opacity="0.55">
            Offering · Pricing · FAQ
          </text>
        </g>
        {/* connector */}
        <path d="M 375 170 Q 405 170 420 170" strokeDasharray="2 3" />
        <circle cx="420" cy="170" r="2" fill="currentColor" />

        {/* page 3 */}
        <g>
          <rect x="420" y="60" width="150" height="220" />
          <line x1="434" y1="84" x2="556" y2="84" />
          <line x1="434" y1="96" x2="500" y2="96" />
          <rect x="434" y="116" width="122" height="14" />
          <rect x="434" y="136" width="122" height="14" />
          <rect x="434" y="156" width="122" height="48" />
          <rect x="434" y="216" width="60" height="24" />
          <text x="420" y="50" fontSize="9" fontFamily="var(--font-mono)" fill="currentColor" style={{ letterSpacing: "0.2em" }}>
            03 · CONTACT
          </text>
          <text x="420" y="296" fontSize="8" fontFamily="var(--font-mono)" fill="currentColor" opacity="0.55">
            Enquiry · Channels · Map
          </text>
        </g>

        {/* annotation lines */}
        <line x1="30" y1="320" x2="570" y2="320" />
        <text x="30" y="338" fontSize="8" fontFamily="var(--font-mono)" fill="currentColor" opacity="0.7" style={{ letterSpacing: "0.25em" }}>
          SIMPLEFRONT · SYSTEM A-01 · FIXED THREE-PAGE ARCHITECTURE
        </text>
        <text x="500" y="338" fontSize="8" fontFamily="var(--font-mono)" fill="currentColor" opacity="0.7" style={{ letterSpacing: "0.2em" }}>
          RM 1,500
        </text>
      </g>
    </svg>
  );
}

/* Animated asterisk / starburst */
export function Asterisk({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`animate-[spin_12s_linear_infinite] ${className}`}
      aria-hidden
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="5" y1="5" x2="19" y2="19" />
        <line x1="19" y1="5" x2="5" y2="19" />
      </g>
    </svg>
  );
}

/* Live UTC ticker with blinking dot */
export function LiveTicker() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const label = now
    ? `KL · ${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")}:${String(now.getUTCSeconds()).padStart(2, "0")} UTC`
    : "KL · --:--:-- UTC";
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em]">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75" />
        <span className="relative rounded-full h-1.5 w-1.5 bg-accent" />
      </span>
      <span suppressHydrationWarning>{label}</span>
    </span>
  );
}


/* Large vertical text rail */
export function VerticalRail({ text }: { text: string }) {
  return (
    <div
      className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
    >
      {text}
    </div>
  );
}
