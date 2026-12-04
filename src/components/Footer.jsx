import { profile } from "../data/profile";
import { ArrowUp, ArrowUpRight, socialIcons } from "./icons";

const footerLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "music", label: "Music" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
  { id: "guestbook", label: "Guestbook" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-6 border-t border-white/[0.06]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-neon/40 to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:py-14">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label="ArdiDev — Home">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-neon to-crimson font-display text-base font-bold text-white">
                A
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-cream">
                Ardi<span className="text-violet-soft">Dev</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-[12px] leading-relaxed text-muted">
              {profile.bio}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10.5px] text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted/60">Navigasi</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[12px] text-muted transition hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted/60">Terhubung</p>
            <ul className="mt-4 space-y-2.5">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.id];
                if (!Icon) return null;
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 text-[12px] text-muted transition hover:text-cream"
                    >
                      <Icon className="h-3.5 w-3.5 text-muted/60 transition group-hover:text-violet-soft" />
                      {social.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.06] py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11.5px] text-muted">
              © 2026 <span className="font-medium text-cream/85">Ardi Pebriyan</span>. All rights reserved.
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/40">
              Built with React, Vite & Tailwind CSS
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white/[0.04] px-4 py-2 text-[11px] font-medium text-cream/80 transition hover:border-violet-soft/40 hover:bg-white/[0.07] hover:text-cream"
          >
            Kembali ke Atas
            <span className="grid h-5 w-5 place-items-center rounded-full bg-violet-soft/15 text-violet-soft transition group-hover:-translate-y-0.5">
              <ArrowUp className="h-3 w-3" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
