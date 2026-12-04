import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { ArrowUpRight, Check, Sparkles, X } from "./icons";

export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useLockBodyScroll(Boolean(project));

  useEffect(() => {
    if (!project) return undefined;

    const previous = document.activeElement;
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLinks = Boolean(project.links?.demo || project.links?.repo);

  return createPortal(
    <div className="fixed inset-0 z-[80] overflow-y-auto">
      <div
        className="fixed inset-0 bg-ink/85 backdrop-blur-md"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="relative flex min-h-full items-center justify-center p-4 sm:p-6">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="glass-strong relative w-full max-w-3xl overflow-hidden rounded-3xl shadow-[0_50px_120px_-30px_rgba(0,0,0,0.95)]"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-ink/60 text-cream/80 backdrop-blur transition hover:bg-white/10 hover:text-cream"
          >
            <X className="h-4 w-4" />
          </button>

          <div
            className="relative h-44 overflow-hidden sm:h-48"
            style={{
              background: `linear-gradient(135deg, ${project.accent.from}45, ${project.accent.to}30)`,
            }}
          >
            <div className="bg-grid absolute inset-0 opacity-40" />
            <div
              className="absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-40 blur-3xl"
              style={{ backgroundColor: project.accent.to }}
            />
            <span className="absolute -bottom-3 right-6 select-none text-6xl opacity-90 sm:text-7xl">
              {project.emoji}
            </span>

            <div className="absolute bottom-5 left-5 right-20 sm:left-7">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="chip border-white/15 bg-ink/40 text-cream/85">{project.category}</span>
                <span className="font-mono text-[10px] text-cream/60">{project.year}</span>
              </div>
              <h2 id="project-modal-title" className="font-display text-3xl font-semibold text-cream sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-cream/70">{project.subtitle}</p>
            </div>
          </div>

          <div className="max-h-[62vh] overflow-y-auto p-5 sm:max-h-[60vh] sm:p-7">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "Peran", value: project.role },
                { label: "Tahun", value: project.year },
                { label: "Status", value: project.status },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/70">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[12px] font-medium leading-snug text-cream/90">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-soft">
                Tentang proyek
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{project.description}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-soft">
                Sorotan
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-cream/80">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-neon/15 text-violet-soft">
                      <Check className="h-3 w-3" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-soft">
                Tech stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.note ? (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-3.5 text-[11.5px] leading-relaxed text-amber-100/70">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                {project.note}
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
              {hasLinks ? (
                <>
                  {project.links.demo ? (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-neon to-violet-deep px-4 py-2 text-xs font-medium text-white transition hover:brightness-110"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {project.links.repo ? (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-4 py-2 text-xs font-medium text-cream/85 transition hover:border-violet-soft/40"
                    >
                      Repository
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </>
              ) : (
                <p className="text-[11.5px] text-muted/70">
                  Demo publik belum tersedia — silakan tanya detailnya lewat halaman kontak.
                </p>
              )}

              <a
                href="#contact"
                onClick={onClose}
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-violet-soft transition hover:text-cream"
              >
                Tanya detail proyek
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
