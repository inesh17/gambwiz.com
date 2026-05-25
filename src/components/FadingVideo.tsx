import { useEffect, useRef, useState, type CSSProperties } from "react";
import Hls from "hls.js";

const FADE_MS = 500;
const FADE_OUT_LEAD = 0.55;

type FadingVideoProps = {
  src: string;
  className?: string;
  style?: CSSProperties;
  flipY?: boolean;
  /** Native seamless loop (hero). Default false keeps footer fade/restart behavior. */
  loop?: boolean;
};

export function FadingVideo({
  src,
  className,
  style,
  flipY = false,
  loop = false,
}: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = "0";
    const isHls = src.includes(".m3u8");
    let hls: Hls | null = null;

    if (isHls && Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
    } else if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else if (!isHls) {
      video.src = src;
    }

    const fadeTo = (target: number, duration = FADE_MS) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const start = performance.now();
      const from = parseFloat(video.style.opacity || "0");
      const delta = target - from;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        video.style.opacity = String(from + delta * t);
        if (t < 1) rafRef.current = requestAnimationFrame(step);
        else rafRef.current = null;
      };
      rafRef.current = requestAnimationFrame(step);
    };

    const onLoadedData = () => {
      video.style.opacity = "0";
      void video.play().catch(() => {});
      fadeTo(1, FADE_MS);
    };

    const onTimeUpdate = () => {
      if (loop) return;
      const dur = video.duration;
      if (!isFinite(dur) || dur <= 0) return;
      const remaining = dur - video.currentTime;
      if (
        !fadingOutRef.current &&
        remaining <= FADE_OUT_LEAD &&
        remaining > 0
      ) {
        fadingOutRef.current = true;
        fadeTo(0, FADE_MS);
      }
    };

    const onEnded = () => {
      if (loop) return;
      video.style.opacity = "0";
      setTimeout(() => {
        try {
          video.currentTime = 0;
          void video.play().catch(() => {});
          fadingOutRef.current = false;
          fadeTo(1, FADE_MS);
        } catch {
          /* ignore */
        }
      }, 100);
    };

    const onError = () => setErrored(true);

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("error", onError);
    if (!loop) {
      video.addEventListener("timeupdate", onTimeUpdate);
      video.addEventListener("ended", onEnded);
    }
    if (video.readyState >= 2) onLoadedData();

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("error", onError);
      if (!loop) {
        video.removeEventListener("timeupdate", onTimeUpdate);
        video.removeEventListener("ended", onEnded);
      }
      hls?.destroy();
    };
  }, [src, loop]);

  if (errored) return null;

  return (
    <video
      ref={videoRef}
      className={className}
      style={{
        opacity: 0,
        transform: flipY ? "scaleY(-1)" : undefined,
        ...style,
      }}
      autoPlay
      muted
      playsInline
      loop={loop}
      preload="auto"
    />
  );
}
