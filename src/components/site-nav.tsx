import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

export function SiteNav() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const hh = d.getUTCHours().toString().padStart(2, "0");
      const mm = d.getUTCMinutes().toString().padStart(2, "0");
      setTime(`${hh}:${mm} UTC`);
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `hover:text-accent transition-colors ${isActive ? "text-accent" : ""}`;

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-bold text-foreground">
            SimpleFront Studio
          </Link>
          <span className="text-muted-foreground hidden md:inline-block">
            {time ? `${time} · KL` : "Ver. 2.04 / 2026"}
          </span>
        </div>
        <div className="flex items-center gap-6 md:gap-10">
          <NavLink to="/" end className={navClass}>
            Home<span className="hidden md:inline"> [01]</span>
          </NavLink>
          <NavLink to="/services" className={navClass}>
            Services<span className="hidden md:inline"> [02]</span>
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `${navClass({ isActive })} font-bold`}>
            Contact<span className="hidden md:inline"> [03]</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
