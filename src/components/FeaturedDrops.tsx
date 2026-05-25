import { motion } from "framer-motion";
import { ArrowUpRight } from "./icons";

const DROPS = [
  {
    title: "Weekly Bonuses",
    span: "md:col-span-7",
    gradient: "from-violet-600/40 via-fuchsia-600/30 to-pink-500/20",
  },
  {
    title: "Exclusive Drops",
    span: "md:col-span-5",
    gradient: "from-pink-600/35 via-purple-600/25 to-violet-800/20",
  },
  {
    title: "Live Highlights",
    span: "md:col-span-5",
    gradient: "from-fuchsia-600/35 via-violet-700/30 to-indigo-900/20",
  },
  {
    title: "Community Rewards",
    span: "md:col-span-7",
    gradient: "from-purple-600/40 via-pink-500/25 to-fuchsia-400/20",
  },
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  viewport: { once: true, margin: "-100px" },
};

export function FeaturedDrops() {
  return (
    <section id="drops" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.header {...fadeUp} className="mb-10 md:mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">
              Featured Drops
            </span>
          </div>
          <h2 className="font-body text-3xl font-light text-text-primary md:text-4xl lg:text-5xl">
            Unlock{" "}
            <span className="font-display italic">exclusive rewards</span>
          </h2>
          <p className="mt-4 max-w-xl font-body text-sm font-light text-muted md:text-base">
            Weekly bonuses, live moments and community-first drops designed for
            the Gambwiz audience.
          </p>
          <button
            type="button"
            className="gradient-border relative mt-8 inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm font-medium text-text-primary transition-all hover:scale-105"
          >
            View all drops
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {DROPS.map((drop, i) => (
            <motion.article
              key={drop.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              className={`group relative min-h-[280px] overflow-hidden rounded-3xl border border-stroke bg-surface ${drop.span}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${drop.gradient}`}
              />
              <div className="absolute inset-0 cosmic-starfield opacity-20" />
              <div className="absolute inset-0 flex items-end p-6 md:p-8">
                <h3 className="font-display text-2xl italic text-text-primary md:text-3xl">
                  {drop.title}
                </h3>
              </div>
              <div className="absolute inset-0 flex scale-100 items-center justify-center opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:bg-bg/70 group-hover:opacity-100 group-hover:backdrop-blur-lg">
                <span className="rounded-full border-2 border-transparent bg-surface/90 px-5 py-2 text-sm font-medium text-text-primary [background-clip:padding-box] relative before:absolute before:inset-[-2px] before:-z-10 before:rounded-full before:accent-gradient">
                  View — {drop.title}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
