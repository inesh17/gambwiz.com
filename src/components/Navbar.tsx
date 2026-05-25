import { useEffect, useState } from "react";
import { ArrowUpRight } from "./icons";
import { NAV_LINKS } from "../constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`relative z-10 w-full px-6 py-5 md:px-8 ${
        scrolled ? "shadow-sm shadow-black/10" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <a
          href="#hero"
          className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full p-[2px] transition-transform duration-300 hover:scale-110"
          style={{
            background:
              "linear-gradient(90deg, #A855F7 0%, #EC4899 50%, #F9A8D4 100%)",
          }}
          aria-label="The Gambwiz Show home"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-bg font-display text-[13px] italic text-text-primary">
            GW
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setActive(link)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === link
                  ? "bg-white/10 text-text-primary"
                  : "text-muted hover:bg-white/10 hover:text-text-primary"
              }`}
            >
              {link}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="group relative inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-medium text-text-primary backdrop-blur-sm transition-transform hover:scale-105"
        >
          <span
            className="pointer-events-none absolute inset-[-2px] -z-10 rounded-full accent-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden
          />
          Join Community
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div
        className="mx-auto mt-[3px] h-px max-w-7xl bg-gradient-to-r from-transparent via-text-primary/20 to-transparent"
        aria-hidden
      />
    </header>
  );
}
