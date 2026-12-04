import { useCallback, useRef, useState } from "react";
import { certificates } from "../data/certificates";
import { content } from "../data/content";
import { projects } from "../data/projects";
import { techStack } from "../data/stack";
import { cn } from "../lib/cn";
import {
  ArrowUpRight,
  Award,
  Code2,
  Sparkles,
  socialIcons,
  Youtube,
} from "./icons";
import ProjectModal from "./ProjectModal";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const tabs = [
  { id: "projects", label: "Projects", count: projects.length },
  { id: "stack", label: "Tech Stack", count: techStack.length },
  { id: "certificates", label: "Certificates", count: certificates.length },
  { id: "content", label: "Content / YouTube", count: content.length },
];

function Panel({ id, active, children }) {
  return (
    <div
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      hidden={!active}
    >
      {children}
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="glass card-lift group flex flex-col overflow-hidden rounded-2xl">
      <div
        className="relative h-36 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.accent.from}40, ${project.accent.to}26)`,
        }}
      >
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div
          className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-50 blur-2xl"
          style={{ backgroundColor: project.accent.to }}
        />
        <span className="absolute -bottom-2 right-4 select-none text-5xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
          {project.emoji}
        </span>
        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
          <span className="chip border-white/15 bg-ink/35 text-cream/85">{project.category}</span>
          <span className="font-mono text-[10px] text-cream/55">{project.year}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-cream">{project.title}</h3>
        <p className="mt-1 text-[11.5px] font-medium text-violet-soft/90">{project.subtitle}</p>
        <p className="mt-3 line-clamp-3 flex-1 text-[12.5px] leading-relaxed text-muted">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 3).map((tech) => (
            <span key={tech} className="chip px-2 py-1 text-[9.5px]">
              {tech}
            </span>
          ))}
          {project.tech.length > 3 ? (
            <span className="chip px-2 py-1 text-[9.5px] text-muted/70">
              +{project.tech.length - 3}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-cream/85 transition group-hover:border-violet-soft/40 group-hover:bg-violet-soft/10 group-hover:text-cream"
        >
          Lihat Detail
          <ArrowUpRight className="h-3.5 w-3.5 text-violet-soft" />
        </button>
      </div>
    </article>
  );
}

function StackCard({ tech }) {
  return (
    <div className="glass card-lift rounded-2xl p-4">
      <div className="flex items-start gap-3">
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border font-mono text-[11px] font-semibold"
          style={{
            backgroundColor: `${tech.color}14`,
            borderColor: `${tech.color}35`,
            color: tech.color,
          }}
        >
          {tech.abbr}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-[13px] font-semibold text-cream">{tech.name}</h3>
            <span className="shrink-0 font-mono text-[10px] text-muted">{tech.level}%</span>
          </div>
          <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/60">
            {tech.category}
          </p>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <div
              className="h-full rounded-full transition-[width] duration-700"
              style={{
                width: `${tech.level}%`,
                background: `linear-gradient(90deg, ${tech.color}88, ${tech.color})`,
                boxShadow: `0 0 10px ${tech.color}55`,
              }}
            />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted/80">{tech.note}</p>
        </div>
      </div>
    </div>
  );
}

function CertificateCard({ certificate }) {
  return (
    <article className="glass card-lift flex flex-col rounded-2xl p-5">
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-xl border"
          style={{
            backgroundColor: `${certificate.accent}14`,
            borderColor: `${certificate.accent}35`,
            color: certificate.accent,
          }}
        >
          <Award className="h-[18px] w-[18px]" />
        </span>
        <span className="chip px-2 py-1 text-[9px]">{certificate.year}</span>
      </div>

      <h3 className="mt-4 text-[13.5px] font-semibold leading-snug text-cream">
        {certificate.title}
      </h3>
      <p className="mt-1 text-[11px] text-violet-soft/90">{certificate.issuer}</p>
      <p className="mt-2 flex-1 text-[11.5px] leading-relaxed text-muted">
        {certificate.description}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
        <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/50">
          certificate
        </span>
        {certificate.href ? (
          <a
            href={certificate.href}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 text-[10.5px] font-medium text-violet-soft transition hover:text-cream"
          >
            Lihat
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ) : (
          <span className="text-[10px] text-muted/50">Tersedia atas permintaan</span>
        )}
      </div>
    </article>
  );
}

function ContentCard({ item }) {
  const Icon = socialIcons[item.icon] ?? Code2;

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer noopener"
      className="glass card-lift group flex flex-col rounded-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-xl border"
          style={{
            backgroundColor: `${item.accent}14`,
            borderColor: `${item.accent}35`,
            color: item.accent,
          }}
        >
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/60">
          {item.platform}
        </span>
      </div>

      <h3 className="mt-4 text-[13.5px] font-semibold leading-snug text-cream">{item.title}</h3>
      <p className="mt-0.5 text-[11px] text-violet-soft/90">{item.handle}</p>
      <p className="mt-2 flex-1 text-[11.5px] leading-relaxed text-muted">{item.description}</p>

      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
        <span className="text-[10px] text-muted/60">{item.meta}</span>
        <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-cream/70 transition group-hover:text-violet-soft">
          Kunjungi
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>
    </a>
  );
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("projects");
  const [selectedProject, setSelectedProject] = useState(null);
  const tabRefs = useRef([]);

  const closeModal = useCallback(() => setSelectedProject(null), []);

  const onTabKeyDown = (event, index) => {
    let next = null;

    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;

    if (next === null) return;

    event.preventDefault();
    setActiveTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="relative scroll-mt-24">
      <div className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Portfolio"
            title={
              <span id="portfolio-title">
                Karya, tools, dan hal yang{" "}
                <span className="text-gradient">saya bagikan</span>.
              </span>
            }
            description="Telusuri proyek yang saya bangun, teknologi yang saya pakai, sertifikat, serta konten yang saya buat."
          />
          <Reveal delay={120} className="hidden shrink-0 lg:block">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-muted">
              <Sparkles className="h-3 w-3 text-violet-soft" />
              {projects.length} proyek · {techStack.length} tech
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div
            role="tablist"
            aria-label="Filter portofolio"
            className="no-scrollbar -mx-1 mt-9 flex gap-2 overflow-x-auto px-1 pb-1"
          >
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2.5 text-[11.5px] font-medium transition",
                    isActive
                      ? "border-violet-soft/40 bg-violet-soft/10 text-cream shadow-[0_0_24px_-12px_rgba(139,92,246,0.8)]"
                      : "border-line bg-white/[0.02] text-muted hover:border-white/15 hover:text-cream",
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      "grid min-w-4 place-items-center rounded-full px-1 py-0.5 font-mono text-[8.5px]",
                      isActive ? "bg-violet-soft/20 text-violet-soft" : "bg-white/[0.06] text-muted/70",
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-7">
          <Panel id="projects" active={activeTab === "projects"}>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[11.5px] text-muted">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-soft" />
              Setiap proyek adalah ruang belajar — beberapa masih dalam tahap pengembangan dan akan terus diperbarui.
            </div>
          </Panel>

          <Panel id="stack" active={activeTab === "stack"}>
            <div className="grid gap-3 sm:grid-cols-2">
              {techStack.map((tech) => (
                <StackCard key={tech.name} tech={tech} />
              ))}
            </div>
          </Panel>

          <Panel id="certificates" active={activeTab === "certificates"}>
            <div className="grid gap-4 sm:grid-cols-2">
              {certificates.map((certificate) => (
                <CertificateCard key={certificate.id} certificate={certificate} />
              ))}
            </div>
          </Panel>

          <Panel id="content" active={activeTab === "content"}>
            <div className="grid gap-4 sm:grid-cols-2">
              {content.map((item) => (
                <ContentCard key={item.id} item={item} />
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <p className="text-[11.5px] text-muted">
                Konten baru dipublikasikan secara berkala di YouTube dan platform lainnya.
              </p>
              <a
                href="https://www.youtube.com/@ArdiPebriyanCH"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-violet-soft transition hover:text-cream"
              >
                <Youtube className="h-3.5 w-3.5" />
                Buka ArdiPebriyanCH
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </Panel>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
}
