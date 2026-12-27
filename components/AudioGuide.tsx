"use client";

import { useRef, useState } from "react";

export default function AudioGuide({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play();
      setPlaying(true);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        className="flex items-center gap-2 rounded-card border border-stamp/40 bg-stamp/5 px-4 py-2.5 font-body text-sm text-stamp transition-colors hover:bg-stamp/10"
      >
        <span aria-hidden="true">{playing ? "⏸" : "▶"}</span>
        {label}
      </button>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onEnded={() => setPlaying(false)}
      />
    </div>
  );
}
