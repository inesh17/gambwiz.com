import { motion } from "framer-motion";

const PERKS = [
  {
    title: "Fresh weekly drops",
    description: "New bonuses and surprises land every week for the crew.",
    tag: "Weekly",
  },
  {
    title: "Live community perks",
    description: "Real-time access, chat energy and insider moments during streams.",
    tag: "Live",
  },
  {
    title: "Bonus unlocks",
    description: "Claim rewards built around loyalty, attention and participation.",
    tag: "Bonus",
  },
  {
    title: "Reward moments",
    description: "Highlights, wins and community-first drops worth showing up for.",
    tag: "Reward",
  },
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  viewport: { once: true, margin: "-100px" },
};

export function CommunityPerks() {
  return (
    <section id="community" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.header {...fadeUp} className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">
              Community
            </span>
          </div>
          <h2 className="font-body text-3xl font-light text-text-primary md:text-4xl lg:text-5xl">
            Built for the community
          </h2>
          <p className="mt-4 max-w-xl font-body text-sm font-light text-muted md:text-base">
            Everything is designed to reward attention, loyalty and
            participation.
          </p>
        </motion.header>

        <ul className="flex flex-col gap-4">
          {PERKS.map((perk, i) => (
            <motion.li
              key={perk.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.06 }}
            >
              <article className="flex flex-col items-start gap-4 rounded-[40px] border border-stroke bg-surface/30 p-4 transition-all duration-300 hover:bg-surface sm:flex-row sm:items-center sm:rounded-full sm:gap-6 sm:p-4">
                <div
                  className="h-16 w-16 shrink-0 rounded-2xl accent-gradient opacity-80 shadow-[0_0_24px_rgba(168,85,247,0.25)] sm:rounded-full"
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl italic text-text-primary md:text-2xl">
                    {perk.title}
                  </h3>
                  <p className="mt-1 font-body text-sm font-light text-muted">
                    {perk.description}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-stroke bg-bg px-4 py-1.5 text-xs uppercase tracking-wider text-muted">
                  {perk.tag}
                </span>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
