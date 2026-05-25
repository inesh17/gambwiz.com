import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOADING_WORDS } from "../constants";

type LoadingScreenProps = {
  onComplete: () => void;
};

const DURATION_MS = 2700;

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / DURATION_MS);
      setCount(Math.round(progress * 100));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 400);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % LOADING_WORDS.length);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col bg-bg">
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute left-6 top-6 text-xs uppercase tracking-[0.3em] text-muted md:left-10 md:top-10"
      >
        The Gambwiz Show
      </motion.p>

      <div className="relative flex flex-1 flex-col items-center justify-center px-4">
        <div
          className="pointer-events-none absolute h-48 w-72 rounded-full blur-[80px] opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(236,72,153,0.5) 0%, transparent 70%)",
          }}
          aria-hidden
        />
        <AnimatePresence mode="wait">
          <motion.span
            key={LOADING_WORDS[wordIndex]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative font-display text-4xl italic text-text-primary/80 md:text-6xl lg:text-7xl"
          >
            {LOADING_WORDS[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      <p className="absolute bottom-24 right-6 font-display text-6xl tabular-nums text-text-primary md:bottom-28 md:right-10 md:text-8xl lg:text-9xl">
        {String(count).padStart(3, "0")}
      </p>

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-stroke/50">
        <div
          className="h-full origin-left accent-gradient"
          style={{
            transform: `scaleX(${count / 100})`,
            boxShadow: "0 0 16px rgba(236, 72, 153, 0.45)",
          }}
        />
      </div>
    </div>
  );
}
