import { profile } from "../data/profile";
import { techStack } from "../data/stack";
import { useCountUp } from "../hooks/useCountUp";
import { useInView } from "../hooks/useInView";
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  MapPin,
  socialIcons,
  Sparkles,
} from "./icons";
import Avatar from "./ui/Avatar";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const quickFactIcons = [Code2, GraduationCap, MapPin, Sparkles];

const interests = [
  "Web Development",
  "IoT & ESP32",
  "UI/UX",
  "Content Creation",
  "Open Source",
];

function StatCard({ value, suffix, label, index }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const count = useCountUp(value, inView);

  return (
    <div ref={ref} className="glass card-lift relative overflow-hidden rounded-2xl p-6">
      <span className="absolute right-4 top-4 font-mono text-[10px] tracking-widest text-muted/40">
        0{index + 1}
      </span>
      <p className="font-display text-4xl font-semibold leading-none text-cream">
        {count}
        <span className="text-gradient-violet">{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</p>
      <div className="mt-5 h-px w-full bg-gradient-to-r from-violet-neon/60 via-violet-neon/10 to-transparent" />
    </div>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Tentang Saya"
          title={
            <span id="about-title">
              Dari rasa penasaran, jadi{" "}
              <span className="text-gradient">karya nyata</span>.
            </span>
          }
          description="Bukan sekadar menulis kode — saya suka memahami masalah, merancang solusi, lalu membagikannya kembali lewat cerita dan konten."
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <Reveal className="lg:sticky lg:top-28">
            <div className="glass rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <Avatar name={profile.name} size="lg" status />
                <div className="min-w-0">
                  <h3 className="truncate font-display text-xl font-semibold text-cream">
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{profile.title}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3.5 border-t border-white/[0.07] pt-6">
                {profile.quickFacts.map((fact, index) => {
                  const Icon = quickFactIcons[index % quickFactIcons.length];
                  return (
                    <div key={fact.label} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.035] text-violet-soft">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/70">
                          {fact.label}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-snug text-cream/85">{fact.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-white/[0.07] pt-5">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.id];
                  if (!Icon) return null;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${social.label} ${social.handle}`}
                      className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.03] text-cream/65 transition hover:border-violet-soft/40 hover:bg-violet-soft/10 hover:text-cream"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-violet-soft transition hover:text-cream"
                >
                  kontak
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-5 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.06] p-4">
                <p className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  {profile.availability}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                  {profile.availabilityNote}
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={100}>
              <div className="space-y-4 text-pretty text-sm leading-relaxed text-muted sm:text-[15px]">
                {profile.bioLong.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span key={interest} className="chip">
                    <span className="h-1 w-1 rounded-full bg-violet-soft" />
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180} className="mt-10">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-cream">
                  <GraduationCap className="h-[18px] w-[18px] text-violet-soft" />
                  Riwayat Pendidikan
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/60">
                  education
                </span>
              </div>

              <ol className="relative space-y-8 border-l border-white/10 pl-6">
                {profile.education.map((item, index) => (
                  <li key={item.school} className="relative">
                    <span
                      className={`absolute -left-[1.8rem] top-1.5 grid h-2.5 w-2.5 place-items-center rounded-full ring-4 ring-ink ${
                        index === 0
                          ? "bg-violet-neon shadow-[0_0_12px_3px_rgba(139,92,246,0.55)]"
                          : "bg-white/25"
                      }`}
                    />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h4 className="font-display text-[15px] font-semibold text-cream">
                        {item.school}
                      </h4>
                      {item.status === "Sekarang" ? (
                        <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-300">
                          {item.status}
                        </span>
                      ) : null}
                      <span className="font-mono text-[10px] text-muted/70">{item.period}</span>
                    </div>
                    <p className="mt-1 text-xs text-violet-soft/90">{item.major}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.description}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {profile.stats.map((stat, index) => (
            <StatCard key={stat.label} {...stat} index={index} />
          ))}
        </div>

        <Reveal delay={120} className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-2.5 hover:[animation-play-state:paused]">
            {[...techStack, ...techStack].map((tech, index) => (
              <span key={`${tech.name}-${index}`} className="chip gap-2 py-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: tech.color, boxShadow: `0 0 8px ${tech.color}` }}
                />
                {tech.name}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
