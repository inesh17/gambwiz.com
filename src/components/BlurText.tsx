import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type BlurTextProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

export function BlurText({
  text,
  className = "",
  as: Tag = "h1",
}: BlurTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const words = text.split(" ");
  const MotionTag = motion[Tag];

  return (
    <div ref={ref}>
    <MotionTag
      className={`name-reveal flex flex-wrap justify-center gap-x-[0.28em] row-gap-[0.1em] ${className}`}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
          animate={
            visible
              ? {
                  filter: ["blur(10px)", "blur(5px)", "blur(0px)"],
                  opacity: [0, 0.5, 1],
                  y: [50, -5, 0],
                }
              : {}
          }
          transition={{
            duration: 0.7,
            times: [0, 0.5, 1],
            ease: "easeOut",
            delay: i * 0.1,
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </MotionTag>
    </div>
  );
}
