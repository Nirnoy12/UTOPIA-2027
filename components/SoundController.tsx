"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export const UTOPIA_AUDIO_SRC = "/audio/utopia-theme.mp3";
export const START_MUSIC_EVENT = "utopia:start-music";

const MUSIC_VOLUME = 0.65;

export function triggerSiteMusicStart() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(START_MUSIC_EVENT));
  }
}

export function SoundController() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMusicOn, setIsMusicOn] = useState<boolean>(false);
  const userTurnedOffRef = useRef<boolean>(false);

  const playMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;

    audio.muted = false;
    audio.volume = MUSIC_VOLUME;

    if (!audio.paused) {
      setIsMusicOn(true);
      return true;
    }

    try {
      setIsMusicOn(true);
      await audio.play();
      return true;
    } catch {
      setIsMusicOn(false);
      return false;
    }
  }, []);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = true;
      audio.pause();
    }
    setIsMusicOn(false);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = MUSIC_VOLUME;

    // Buffer audio after initial paint so "Bring the logo to life" starts playback immediately
    const preloadTimer = window.setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.preload = "auto";
      }
    }, 200);

    const onStartEvent = () => {
      if (!userTurnedOffRef.current) {
        void playMusic();
      }
    };

    const onPlay = () => setIsMusicOn(true);
    const onPause = () => setIsMusicOn(false);

    window.addEventListener(START_MUSIC_EVENT, onStartEvent);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      window.clearTimeout(preloadTimer);
      window.removeEventListener(START_MUSIC_EVENT, onStartEvent);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, [playMusic]);

  const handleToggle = () => {
    if (isMusicOn) {
      userTurnedOffRef.current = true;
      pauseMusic();
    } else {
      userTurnedOffRef.current = false;
      void playMusic();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[110] sm:bottom-6 sm:right-6">
      <audio
        ref={audioRef}
        src={UTOPIA_AUDIO_SRC}
        loop
        preload="metadata"
        playsInline
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isMusicOn}
        aria-label={isMusicOn ? "Turn music off" : "Turn music on"}
        title={isMusicOn ? "Music On (click to turn off)" : "Music Off (click to turn on)"}
        className={`flex h-12 items-center gap-2 rounded-full border-2 px-4 shadow-[0_12px_32px_rgba(24,17,15,0.42)] transition-colors ${
          isMusicOn
            ? "border-[#f5b841] bg-[#18110f] text-[#f5b841] hover:bg-[#241915]"
            : "border-[#fcf6ea]/35 bg-[#18110f]/92 text-[#fcf6ea]/80 hover:border-[#f5b841] hover:text-[#fcf6ea]"
        }`}
      >
        {isMusicOn ? (
          <Volume2 className="h-5 w-5 shrink-0 text-[#f5b841]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-5 w-5 shrink-0 text-[#fcf6ea]/75" aria-hidden="true" />
        )}
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
          {isMusicOn ? "Music On" : "Music Off"}
        </span>
      </button>
    </div>
  );
}
