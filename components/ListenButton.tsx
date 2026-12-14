"use client";

import { useEffect, useRef, useState } from "react";

// 記事の音声読み上げ（ブラウザ標準の読み上げ機能・追加費用なし）。
// 家事をしながら、目が疲れたときでも読み続けられるようにするためのもの。
export default function ListenButton() {
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const [rate, setRate] = useState(1);
  const chunksRef = useRef<string[]>([]);
  const indexRef = useRef(0);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speakFrom = (start: number, speed: number) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    for (let i = start; i < chunksRef.current.length; i++) {
      const u = new SpeechSynthesisUtterance(chunksRef.current[i]);
      u.lang = "ja-JP";
      u.rate = speed;
      u.onend = () => {
        indexRef.current = i + 1;
        if (i + 1 >= chunksRef.current.length) setState("idle");
      };
      synth.speak(u);
    }
  };

  const start = () => {
    const prose = document.querySelector(".prose");
    if (!prose || !("speechSynthesis" in window)) return;
    const text = (prose as HTMLElement).innerText.replace(/\s+/g, " ").trim();
    // 長文を一括で渡すと途中で止まるブラウザがあるため、文単位に分ける
    chunksRef.current = text.match(/[^。！？]+[。！？]?/g)?.filter((s) => s.trim().length > 1) ?? [text];
    indexRef.current = 0;
    speakFrom(0, rate);
    setState("playing");
  };

  const toggle = () => {
    const synth = window.speechSynthesis;
    if (state === "idle") return start();
    if (state === "playing") {
      synth.pause();
      setState("paused");
    } else {
      synth.resume();
      setState("playing");
    }
  };

  const stop = () => {
    window.speechSynthesis?.cancel();
    setState("idle");
  };

  const changeRate = () => {
    const next = rate === 1 ? 1.25 : rate === 1.25 ? 1.5 : 1;
    setRate(next);
    if (state !== "idle") {
      speakFrom(indexRef.current, next);
      setState("playing");
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={toggle}
        className="rounded-card border border-line bg-paper px-3 py-1.5 font-body text-xs text-ink transition-colors hover:border-stamp hover:text-stamp"
        aria-label={state === "playing" ? "読み上げを一時停止" : "記事を読み上げる"}
      >
        {state === "playing" ? "⏸ 一時停止" : state === "paused" ? "▶ 再開" : "🔊 聞く"}
      </button>
      {state !== "idle" && (
        <>
          <button
            type="button"
            onClick={changeRate}
            className="rounded-card border border-line bg-paper px-2 py-1.5 font-mono text-[11px] text-ink-soft transition-colors hover:border-stamp hover:text-stamp"
            aria-label="読み上げ速度を変える"
          >
            {rate}×
          </button>
          <button
            type="button"
            onClick={stop}
            className="rounded-card border border-line bg-paper px-2 py-1.5 font-body text-[11px] text-ink-soft transition-colors hover:border-stamp hover:text-stamp"
            aria-label="読み上げを止める"
          >
            停止
          </button>
        </>
      )}
    </span>
  );
}
