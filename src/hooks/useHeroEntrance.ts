import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useHeroEntrance(ready: boolean) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || !scopeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".name-reveal", {
        opacity: 0,
        y: 50,
        duration: 1.2,
        delay: 0.1,
        ease: "power3.out",
      });

      gsap.from(".blur-in", {
        opacity: 0,
        filter: "blur(10px)",
        y: 20,
        duration: 1,
        stagger: 0.1,
        delay: 0.3,
        ease: "power3.out",
      });
    }, scopeRef);

    return () => ctx.revert();
  }, [ready]);

  return scopeRef;
}
