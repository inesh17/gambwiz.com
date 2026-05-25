import { motion } from "framer-motion";
import { FadingVideo } from "./FadingVideo";
import { BlurText } from "./BlurText";
import { Navbar } from "./Navbar";
import { ArrowUpRight } from "./icons";
import { HERO_VIDEO } from "../constants";
import { useHeroEntrance } from "../hooks/useHeroEntrance";

type HeroProps = {
  animate?: boolean;
};

const fadeIn = {
  initial: { filter: "blur(10px)", opacity: 0, y: 20 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
};

export function Hero({ animate = true }: HeroProps) {
  const scopeRef = useHeroEntrance(animate);

  return (
    <section
      id="hero"
      ref={scopeRef}
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-bg"
    >
      <FadingVideo
        src={HERO_VIDEO}
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[min(527px,70vh)] w-[min(984px,90vw)] max-w-[984px] -translate-x-1/2 -translate-y-1/2 bg-gray-950 opacity-90 blur-[82px]"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-bg/90 via-bg/40 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <div className="flex flex-1 items-center justify-center px-4 py-8">
          <div className="flex w-full max-w-4xl flex-col items-center text-center">
            <motion.div
              initial={animate ? fadeIn.initial : false}
              animate={animate ? fadeIn.animate : undefined}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="blur-in inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] py-1 pl-1 pr-4 shadow-[0_0_40px_rgba(236,72,153,0.18)] backdrop-blur-xl"
            >
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                Live
              </span>
              <span className="text-sm text-white/90">
                New episode drops every week
              </span>
            </motion.div>

            <div className="mt-6 w-full px-2">
              <BlurText
                text="The Gambwiz Show"
                as="h1"
                className="hero-headline name-reveal max-w-4xl font-body text-4xl font-normal leading-[1.02] tracking-[-0.024em] text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] [&_span:nth-child(2)]:bg-gradient-to-l [&_span:nth-child(2)]:from-indigo-500 [&_span:nth-child(2)]:via-purple-500 [&_span:nth-child(2)]:to-amber-300 [&_span:nth-child(2)]:bg-clip-text [&_span:nth-child(2)]:font-display [&_span:nth-child(2)]:italic [&_span:nth-child(2)]:text-transparent"
              />
            </div>

            <motion.p
              initial={animate ? fadeIn.initial : false}
              animate={animate ? fadeIn.animate : undefined}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
              className="blur-in mt-4 mb-8 max-w-2xl font-body text-sm font-light leading-tight text-white/80 md:text-base"
            >
              Bonuses, exclusive drops and live highlights — built for the
              community. Join the show, unlock rewards and never miss a moment.
            </motion.p>

            <motion.div
              initial={animate ? fadeIn.initial : false}
              animate={animate ? fadeIn.animate : undefined}
              transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
              className="blur-in inline-flex flex-wrap items-center justify-center gap-4 md:gap-6"
            >
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white px-6 py-3 text-sm font-medium text-black shadow-[0_0_45px_rgba(236,72,153,0.28)] transition-all duration-300 hover:scale-105 hover:bg-fuchsia-100 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
              >
                Claim Bonus
                <ArrowUpRight />
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white shadow-[0_0_35px_rgba(168,85,247,0.16)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-fuchsia-300/40 hover:bg-white/[0.10] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-400/80"
              >
                Join Community
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
