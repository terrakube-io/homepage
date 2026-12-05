"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero film: muted, looping, inline. It starts on its own unless the visitor asked for reduced
 * motion, and always carries a pause control, since it runs longer than five seconds.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {});
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="film">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/img/teaser-poster.webp"
        width={1920}
        height={1080}
        aria-label="Terrakube in 24 seconds: a cloud block pointing Terraform at Terrakube, one run from queued to applied, the architecture, the governance features and the Helm install line"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/terrakube-teaser.mp4" type="video/mp4" />
      </video>
      <button type="button" className="film-toggle" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
        {playing ? (
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7Z" />
          </svg>
        )}
      </button>
    </div>
  );
}

/** Copies a command block; the label confirms for two seconds. */
export function CopyButton({ text, label = "Copy", ariaLabel }: { text: string; label?: string; ariaLabel?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})}
      aria-label={copied ? "Copied" : ariaLabel}
      aria-live="polite"
    >
      {copied ? "Copied" : label}
    </button>
  );
}
