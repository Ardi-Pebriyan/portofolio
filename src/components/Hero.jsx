import { useEffect, useMemo, useState } from "react";
import { profile } from "../data/profile";
import { cn } from "../lib/cn";
import {
  ArrowRight,
  Code2,
  Cpu,
  Mail,
  MapPin,
  socialIcons,
  Sparkles,
} from "./icons";
import Avatar from "./ui/Avatar";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

function useTypewriter(words, { typeSpeed = 78, deleteSpeed = 36, pause = 1600 } = {}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex % words.length] ?? "";

    if (!deleting && text === word) {
      const timeout = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(timeout);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((index) => (index + 1) % words.length);
      return undefined;
    }

    const timeout = setTimeout(
      () => setText((current) => word.slice(0, current.length + (deleting ? -1 : 1))),
      deleting ? deleteSpeed : typeSpeed,
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 19) return "Selamat sore";
  return "Selamat malam";
}

export default function Hero() {
  const greeting = useMemo(getGreeting, []);
  const typedRole = useTypewriter(profile.roles);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="section-shell py-0">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <Reveal>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[11px] backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-medium text-emerald-300">{profile.availability}</span>
                <span className="h-3 w-px bg-white/15" />
                <span className="inline-flex items-center gap-1 text-muted">
                  <MapPin className="h-3 w-3" />
                  Bandung, ID
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-muted">
                <Sparkles className="h-3.5 w-3.5 text-violet-soft" />
                {greeting}, saya
              </p>
            </Reveal>

            <Reveal delay={140}>
              <h1
                id="hero-title"
                className="mt-3 text-[clamp(2.9rem,8vw,5.1rem)] font-semibold leading-[0.95] tracking-tight"
              >
                <span className="text-cream">{profile.firstName} </span>
                <span className="text-gradient">{profile.lastName}</span>
                <span className="text-crimson">.</span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 max-w-xl font-display text-lg font-medium leading-snug text-cream/90 sm:text-xl">
                Junior Web Developer{" "}
                <span className="text-violet-soft">&</span> Tech Content Creator
              </p>
              <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-[15px]">
                {profile.bio}
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-5 flex items-center gap-2 font-mono text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                <span>fokus:</span>
                <span className="min-w-[10.5rem] text-violet-soft">
                  {typedRole}
                  <span className="caret" />
                </span>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="#portfolio" size="lg" icon={ArrowRight}>
                  Lihat Projek
                </Button>
                <Button href="#contact" size="lg" variant="secondary" icon={Mail} iconPosition="left">
                  Hubungi Saya
                </Button>
              </div>
            </Reveal>

            <Reveal delay={380}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted/70">
                  Temukan saya
                </span>
                <span className="h-px w-8 bg-white/10" />
                <div className="flex items-center gap-2">
                  {profile.socials.map((social) => {
                    const Icon = socialIcons[social.id];
                    if (!Icon) return null;
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        title={`${social.label} — ${social.handle}`}
                        aria-label={`${social.label} ${social.handle}`}
                        className="group grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.035] text-cream/70 transition hover:-translate-y-0.5 hover:border-violet-soft/40 hover:bg-violet-soft/10 hover:text-cream"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={220} className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
            <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-violet-neon/15 blur-3xl" />

            <div className="absolute -right-3 top-20 z-20 hidden animate-float-soft items-center gap-2 rounded-xl border border-white/10 bg-ink-2/90 px-3 py-2 text-[11px] text-cream shadow-lg backdrop-blur sm:flex">
              <Cpu className="h-3.5 w-3.5 text-crimson-soft" />
              <span className="font-mono">ESP32 / IoT</span>
            </div>
            <div className="absolute -left-4 bottom-28 z-20 hidden animate-float items-center gap-2 rounded-xl border border-white/10 bg-ink-2/90 px-3 py-2 text-[11px] text-cream shadow-lg backdrop-blur sm:flex [animation-delay:-2s]">
              <Code2 className="h-3.5 w-3.5 text-violet-soft" />
              <span className="font-mono">Vue.js</span>
            </div>

            <div className="glass relative overflow-hidden rounded-[2rem] p-2.5 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]">
              <div className="overflow-hidden rounded-[1.55rem] border border-white/[0.07] bg-[#070512]/95">
                <div className="relative h-24 bg-gradient-to-br from-violet-neon/30 via-violet-deep/15 to-crimson/20">
                  <div className="bg-grid absolute inset-0 opacity-40" />
                  <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-cream/70 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    available
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <div className="-mt-11 flex items-end justify-between">
                    <Avatar name={profile.name} size="lg" status className="drop-shadow-2xl" />
                    <span className="mb-1 font-mono text-[10px] text-muted">@ardipebriyan</span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-xl font-semibold text-cream">{profile.name}</h3>
                    <p className="mt-1 text-[12px] text-muted">{profile.title}</p>
                  </div>

                  <div className="mt-4 overflow-x-auto rounded-xl border border-white/[0.07] bg-ink/70 p-3.5 no-scrollbar">
                    <pre className="font-mono text-[11.5px] leading-[1.9] text-cream/80">
                      <code>
                        <span className="text-violet-soft">const</span>{" "}
                        <span className="text-cream">ardi</span>{" "}
                        <span className="text-muted">=</span>{" "}
                        <span className="text-crimson-soft">{"{"}</span>
                        {"\n"}  stack: <span className="text-emerald-300">["Vue", "PHP", "Node"]</span>,
                        {"\n"}  focus: <span className="text-emerald-300">"IoT × Web"</span>,
                        {"\n"}  openToWork: <span className="text-amber-300">true</span>,
                        {"\n"}
                        <span className="text-crimson-soft">{"}"}</span>
                        <span className="text-muted">;</span>
                        <span className="caret" />
                      </code>
                    </pre>
                  </div>

                  <div className="mt-4 grid grid-cols-3 divide-x divide-white/[0.07] rounded-xl border border-white/[0.07] bg-white/[0.02] py-3 text-center">
                    {profile.stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="font-display text-lg font-semibold text-cream">
                          {stat.value}
                          <span className="text-violet-soft">{stat.suffix}</span>
                        </p>
                        <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition hover:text-cream lg:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-violet-soft" />
        </span>
      </a>
    </section>
  );
}
