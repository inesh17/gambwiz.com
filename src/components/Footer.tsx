import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FadingVideo } from "./FadingVideo";
import { ArrowUpRight } from "./icons";
import { FOOTER_VIDEO, MARQUEE_TEXT, SOCIAL_LINKS } from "../constants";

export function Footer() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  const marqueeItems = Array.from({ length: 10 }, (_, i) => (
    <span
      key={i}
      className="shrink-0 px-8 font-display text-5xl italic text-text-primary/20 md:text-7xl lg:text-8xl"
    >
      {MARQUEE_TEXT}
    </span>
  ));

  return (
    <footer id="contact" className="relative overflow-hidden bg-bg pt-16 md:pt-20 pb-8 md:pb-12">
      <div className="absolute inset-0">
        <FadingVideo
          src={FOOTER_VIDEO}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          flipY
        />
        <div className="absolute inset-0 bg-black/70" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 30% 20%, rgba(168,85,247,0.25), transparent 45%),
              radial-gradient(circle at 70% 80%, rgba(236,72,153,0.2), transparent 40%)
            `,
          }}
          aria-hidden
        />
      </div>

      <div className="relative z-10 overflow-hidden py-12">
        <div ref={trackRef} className="flex w-max whitespace-nowrap">
          {marqueeItems}
          {marqueeItems}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-6 text-center md:px-10">
        <h2 className="font-body text-2xl font-light text-text-primary md:text-3xl">
          Ready to join{" "}
          <span className="font-display italic">The Gambwiz Show</span>?
        </h2>
        <p className="mt-3 max-w-md font-body text-sm font-light text-muted">
          Claim bonuses, catch live drops and stay close to the community.
        </p>
        <button
          type="button"
          className="gradient-border relative mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-8 py-3.5 text-sm font-medium text-text-primary backdrop-blur-xl transition-all hover:scale-105"
        >
          Join Community
          <ArrowUpRight />
        </button>
      </div>

      <div className="relative z-10 mx-auto mt-16 flex max-w-[1200px] flex-col items-center justify-between gap-6 border-t border-stroke/50 px-6 pt-8 md:flex-row md:px-10">
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-500" />
          </span>
          Live community open
        </div>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} The Gambwiz Show
        </p>
      </div>
    </footer>
  );
}
