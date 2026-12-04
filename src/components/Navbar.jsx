import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { useScrollProgress } from "../hooks/useScrollProgress";
import { cn } from "../lib/cn";
import { ArrowUpRight, Menu, X } from "./icons";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(links.map((link) => link.id));
  const progress = useScrollProgress();

  useLockBodyScroll(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/[0.04]">
        <div
          className="h-full bg-gradient-to-r from-violet-neon via-violet-soft to-crimson transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4">
        <div
          className={cn(
            "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-500 sm:px-5",
            scrolled || open
              ? "border-line bg-ink/75 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-2.5"
            aria-label="ArdiDev — kembali ke bagian Home"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-neon to-crimson font-display text-base font-bold text-white shadow-[0_0_22px_-4px_rgba(139,92,246,0.9)]">
              A
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-semibold tracking-tight text-cream">
                Ardi<span className="text-violet-soft">Dev</span>
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                Portfolio 2026
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[13px] transition-colors duration-200",
                    isActive ? "text-cream" : "text-muted hover:text-cream",
                  )}
                >
                  {isActive ? (
                    <span className="absolute inset-0 rounded-full bg-white/[0.06] ring-1 ring-white/10" />
                  ) : null}
                  <span className="relative">{link.label}</span>
                  {isActive ? (
                    <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-violet-soft shadow-[0_0_8px_2px_rgba(139,92,246,0.8)]" />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-4 py-2 text-xs font-medium text-cream transition hover:border-violet-soft/40 hover:bg-white/[0.08] sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5 text-violet-soft" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.04] text-cream transition hover:border-violet-soft/40 hover:bg-white/[0.08] md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-xl"
          />
          <div className="absolute inset-x-4 top-[5.5rem] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#140d2b]/95 to-[#070510]/95 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
            <div className="mb-4 flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {profile.availability}
            </div>

            <nav className="flex flex-col" aria-label="Navigasi mobile">
              {links.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between border-b border-white/[0.06] py-3.5 text-lg font-medium transition-colors",
                    active === link.id ? "text-violet-soft" : "text-cream/85 hover:text-cream",
                  )}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-muted/60">0{index + 1}</span>
                    {link.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </a>
              ))}
            </nav>

            <div className="mt-5 flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {profile.title.split("&")[0].trim()}
              </p>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-neon to-violet-deep px-4 py-2 text-xs font-medium text-white"
              >
                Hubungi Saya
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
