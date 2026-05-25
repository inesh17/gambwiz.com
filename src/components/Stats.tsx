import { motion } from "framer-motion";
import { ClockIcon, GlobeIcon } from "./icons";

const STATS = [
  {
    value: "Weekly",
    label: "Fresh Drops & Bonuses",
    icon: ClockIcon,
  },
  {
    value: "24/7",
    label: "Live Community Perks",
    icon: GlobeIcon,
  },
  {
    value: "Community",
    label: "Built With & For The Audience",
    icon: null,
  },
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  viewport: { once: true, margin: "-100px" },
};

export function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {STATS.map((stat, i) => (
            <motion.article
              key={stat.value}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              className="relative overflow-hidden rounded-3xl border border-stroke bg-white/[0.04] p-8 backdrop-blur-xl transition-shadow hover:shadow-[0_0_48px_rgba(168,85,247,0.2)]"
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full accent-gradient opacity-20 blur-2xl"
                aria-hidden
              />
              {stat.icon && <stat.icon className="text-accent" />}
              <p className="mt-4 font-display text-4xl italic leading-none text-text-primary md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 font-body text-xs uppercase tracking-wider text-muted">
                {stat.label}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
