import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { playlist } from "../data/playlist";
import { cn } from "../lib/cn";
import { formatDuration } from "../lib/format";
import {
  Music2,
  Pause,
  Play,
  Shuffle,
  SkipBack,
  SkipForward,
  Spotify,
} from "./icons";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

function Equalizer({ className }) {
  return (
    <span className={cn("flex h-3.5 items-end gap-[2px] text-violet-soft", className)} aria-hidden="true">
      {[0, 1, 2, 3].map((index) => (
        <span key={index} className="eq-bar h-full" />
      ))}
    </span>
  );
}

export default function MusicVibe() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shuffle, setShuffle] = useState(false);

  const track = playlist[activeIndex];
  const percent = Math.min(100, Math.round((progress / track.seconds) * 100));

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setProgress((value) => (value < track.seconds ? value + 1 : value));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, track.seconds]);

  useEffect(() => {
    if (progress < track.seconds) return;

    setProgress(0);
    setActiveIndex((index) => {
      if (shuffle && playlist.length > 1) {
        let nextIndex = index;
        while (nextIndex === index) {
          nextIndex = Math.floor(Math.random() * playlist.length);
        }
        return nextIndex;
      }
      return (index + 1) % playlist.length;
    });
  }, [progress, track.seconds, shuffle]);

  const playTrack = (index) => {
    if (index === activeIndex) {
      setIsPlaying((value) => !value);
      return;
    }
    setActiveIndex(index);
    setProgress(0);
    setIsPlaying(true);
  };

  const changeTrack = (step) => {
    setActiveIndex((index) => (index + step + playlist.length) % playlist.length);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <section id="music" aria-labelledby="music-title" className="relative scroll-mt-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Music Vibe"
          title={
            <span id="music-title">
              A little music.{" "}
              <span className="text-gradient">A lot of ideas.</span>
            </span>
          }
          description="Playlist yang menemani sesi ngoding, merakit sensor, dan menulis ide. Pilih satu track, lalu biarkan fokus mengalir."
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-7">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
                style={{ backgroundColor: `${track.gradient[0]}33` }}
              />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-crimson shadow-[0_0_8px_2px_rgba(255,77,109,0.6)]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                    {isPlaying ? "Now playing" : "Paused"}
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  simulasi
                </span>
              </div>

              <div className="relative my-8 flex justify-center">
                <div className="absolute top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-violet-neon/20 blur-3xl sm:h-48 sm:w-48" />
                <div className="relative h-40 w-40 sm:h-48 sm:w-48">
                  <div
                    className={cn(
                      "absolute inset-0 rounded-full border border-white/10 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.9)]",
                      isPlaying && "animate-spin-slow",
                    )}
                    style={{
                      background: `repeating-radial-gradient(circle at center, rgba(0,0,0,0.32) 0 2px, transparent 2px 7px), conic-gradient(from 20deg, ${track.gradient[0]}, ${track.gradient[1]}, ${track.gradient[0]})`,
                    }}
                  >
                    <div className="absolute inset-[31%] grid place-items-center rounded-full bg-ink/85 text-2xl ring-1 ring-white/15 backdrop-blur sm:text-3xl">
                      {track.emoji}
                    </div>
                  </div>
                  {isPlaying ? (
                    <span className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-ink/90 px-2.5 py-1 backdrop-blur">
                      <Equalizer />
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                        playing
                      </span>
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="relative text-center">
                <h3 className="font-display text-2xl font-semibold text-cream">{track.title}</h3>
                <p className="mt-1 text-xs text-muted">
                  {track.artist} · <span className="text-violet-soft/80">{track.mood}</span>
                </p>
                <p className="sr-only" aria-live="polite">
                  {isPlaying ? `Sedang memutar ${track.title}` : `Paused ${track.title}`}
                </p>
              </div>

              <div className="relative mt-6">
                <input
                  type="range"
                  min="0"
                  max={track.seconds}
                  value={progress}
                  onChange={(event) => setProgress(Number(event.target.value))}
                  aria-label={`Posisi lagu ${track.title}`}
                  className="music-range"
                  style={{
                    background: `linear-gradient(to right, #8b5cf6 ${percent}%, rgba(255,255,255,0.12) ${percent}%)`,
                  }}
                />
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
                  <span>{formatDuration(progress)}</span>
                  <span>{track.duration}</span>
                </div>
              </div>

              <div className="relative mt-3 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setShuffle((value) => !value)}
                  aria-pressed={shuffle}
                  aria-label={shuffle ? "Matikan shuffle" : "Aktifkan shuffle"}
                  className={cn(
                    "grid h-10 w-10 place-items-center rounded-full transition",
                    shuffle
                      ? "bg-violet-soft/15 text-violet-soft ring-1 ring-violet-soft/30"
                      : "text-muted hover:bg-white/5 hover:text-cream",
                  )}
                >
                  <Shuffle className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => changeTrack(-1)}
                  aria-label="Track sebelumnya"
                  className="grid h-11 w-11 place-items-center rounded-full text-cream/80 transition hover:bg-white/5 hover:text-cream"
                >
                  <SkipBack className="h-[18px] w-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((value) => !value)}
                  aria-label={isPlaying ? "Jeda" : "Putar"}
                  className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-violet-neon to-violet-deep text-white shadow-[0_0_30px_-6px_rgba(139,92,246,0.9)] transition hover:brightness-110 active:scale-95"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => changeTrack(1)}
                  aria-label="Track berikutnya"
                  className="grid h-11 w-11 place-items-center rounded-full text-cream/80 transition hover:bg-white/5 hover:text-cream"
                >
                  <SkipForward className="h-[18px] w-[18px]" />
                </button>
                <a
                  href={profile.spotify}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Buka Spotify"
                  className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:bg-emerald-400/10 hover:text-emerald-300"
                >
                  <Spotify className="h-4 w-4" />
                </a>
              </div>

              <p className="relative mt-5 text-center text-[10px] leading-relaxed text-muted/60">
                Pemutar ini adalah simulasi visual. Tidak ada audio yang diputar.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass rounded-3xl p-4 sm:p-5">
              <div className="flex items-end justify-between px-1 pb-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-violet-soft">
                    daily rotation
                  </p>
                  <h3 className="mt-1 flex items-center gap-2 font-display text-lg font-semibold text-cream">
                    <Music2 className="h-4 w-4 text-crimson" />
                    Playlist harian
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-muted/60">{playlist.length} track</span>
              </div>

              <ul className="mt-1 space-y-1">
                {playlist.map((item, index) => {
                  const isActive = index === activeIndex;
                  const playing = isActive && isPlaying;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => playTrack(index)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "group flex w-full items-center gap-3 rounded-xl border px-2.5 py-2.5 text-left transition",
                          isActive
                            ? "border-violet-soft/25 bg-violet-soft/[0.08]"
                            : "border-transparent hover:border-white/[0.07] hover:bg-white/[0.035]",
                        )}
                      >
                        <span className="grid w-5 shrink-0 place-items-center font-mono text-[10px] text-muted/60">
                          {playing ? (
                            <Equalizer className="h-3 text-violet-soft" />
                          ) : (
                            `0${index + 1}`
                          )}
                        </span>

                        <span
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-base shadow-inner"
                          style={{
                            background: `linear-gradient(135deg, ${item.gradient[0]}55, ${item.gradient[1]}55)`,
                            border: `1px solid ${item.gradient[0]}55`,
                          }}
                        >
                          {item.emoji}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block truncate text-[13px] font-medium",
                              isActive ? "text-violet-soft" : "text-cream/90",
                            )}
                          >
                            {item.title}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-muted">
                            {item.artist}
                          </span>
                        </span>

                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted transition group-hover:bg-white/5 group-hover:text-cream">
                          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        </span>
                        <span className="w-9 shrink-0 text-right font-mono text-[10px] text-muted/70">
                          {item.duration}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.07] px-1 pt-4">
                <p className="text-[11px] leading-relaxed text-muted/70">
                  Kurasi pribadi untuk sesi fokus.
                </p>
                <a
                  href={profile.spotify}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1.5 text-[10px] font-medium text-emerald-300 transition hover:bg-emerald-400/15"
                >
                  <Spotify className="h-3 w-3" />
                  Buka Spotify
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
