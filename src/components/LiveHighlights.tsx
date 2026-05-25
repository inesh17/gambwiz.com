import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "./icons";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  "Bonus Moment",
  "Weekly Drop",
  "Live Clip",
  "Reward Unlock",
  "Community Win",
  "Show Highlight",
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  viewport: { once: true, margin: "-100px" },
};

export function LiveHighlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const left = colLeftRef.current;
    const right = colRightRef.current;
    if (!section || !pin || !left || !right) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: pin,
        pinSpacing: true,
      });

      gsap.to(left, {
        y: -180,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      gsap.to(right, {
        y: 180,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      gsap.utils.toArray<HTMLElement>(".highlight-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { rotation: i % 2 === 0 ? -6 : 6 },
          {
            rotation: i % 2 === 0 ? 4 : -4,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="live"
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg"
    >
      <div ref={pinRef} className="relative flex h-screen items-center justify-center">
        <div className="relative z-20 mx-auto max-w-[1200px] px-6 text-center md:px-10">
          <motion.div {...fadeUp}>
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-stroke" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted">
                Live Highlights
              </span>
              <span className="h-px w-8 bg-stroke" />
            </div>
            <h2 className="font-body text-3xl font-light text-text-primary md:text-5xl lg:text-6xl">
              Moments worth{" "}
              <span className="font-display italic">watching</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-body text-sm font-light text-muted md:text-base">
              Catch the drops, highlights and rewards that make the show feel
              alive.
            </p>
            <button
              type="button"
              className="gradient-border relative mt-8 inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm font-medium text-text-primary transition-all hover:scale-105"
            >
              Join the community
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-12 px-6 md:gap-40 md:px-10">
            <div ref={colLeftRef} className="flex flex-col items-end gap-10 pt-24">
              {ITEMS.filter((_, i) => i % 2 === 0).map((title, i) => (
                <HighlightCard key={title} title={title} index={i} />
              ))}
            </div>
            <div
              ref={colRightRef}
              className="flex flex-col items-start gap-10 pt-48"
            >
              {ITEMS.filter((_, i) => i % 2 === 1).map((title, i) => (
                <HighlightCard key={title} title={title} index={i + 3} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HighlightCard({
  title,
  index,
}: {
  title: string;
  index: number;
}) {
  return (
    <div
      className="highlight-card relative aspect-square w-full max-w-[280px] overflow-hidden rounded-3xl border border-stroke bg-surface shadow-[0_0_40px_rgba(168,85,247,0.12)] md:max-w-[320px]"
      style={{
        transform: `rotate(${index % 2 === 0 ? -5 : 5}deg)`,
      }}
    >
      <div className="absolute inset-0 accent-gradient opacity-30" />
      <div className="absolute inset-0 cosmic-starfield opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent" />
      <p className="absolute bottom-4 left-4 right-4 font-display text-lg italic text-text-primary md:text-xl">
        {title}
      </p>
    </div>
  );
}
