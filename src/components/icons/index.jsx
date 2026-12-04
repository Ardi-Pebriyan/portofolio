function StrokeIcon({ children, className = "h-5 w-5", viewBox = "0 0 24 24", ...props }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

function FillIcon({ children, className = "h-5 w-5", viewBox = "0 0 24 24", ...props }) {
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRight({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </StrokeIcon>
  );
}

export function ArrowRight({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </StrokeIcon>
  );
}

export function ArrowUp({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </StrokeIcon>
  );
}

export function MapPin({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </StrokeIcon>
  );
}

export function Mail({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </StrokeIcon>
  );
}

export function Copy({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </StrokeIcon>
  );
}

export function Check({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="m5 13 4 4L19 7" />
    </StrokeIcon>
  );
}

export function Menu({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </StrokeIcon>
  );
}

export function X({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </StrokeIcon>
  );
}

export function Play({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <path d="M7 4.5v15l12.5-7.5L7 4.5Z" />
    </FillIcon>
  );
}

export function Pause({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </FillIcon>
  );
}

export function SkipBack({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <path d="M19 20 9 12l10-8v16Z" />
      <rect x="5" y="4" width="2.4" height="16" rx="1" />
    </FillIcon>
  );
}

export function SkipForward({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <path d="M5 4l10 8-10 8V4Z" />
      <rect x="16.6" y="4" width="2.4" height="16" rx="1" />
    </FillIcon>
  );
}

export function Shuffle({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M16 3h5v5" />
      <path d="M4 20 21 3" />
      <path d="M21 16v5h-5" />
      <path d="m15 15 6 6" />
      <path d="m4 4 5 5" />
    </StrokeIcon>
  );
}

export function Github({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </FillIcon>
  );
}

export function Youtube({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </FillIcon>
  );
}

export function Instagram({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M17.5 6.6h.01" />
    </StrokeIcon>
  );
}

export function Tiktok({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
    </FillIcon>
  );
}

export function Spotify({ className, ...props }) {
  return (
    <FillIcon className={className} {...props}>
      <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.5 17.3a.9.9 0 0 1-1.24.3c-3.4-2.08-7.68-2.55-12.72-1.4a.9.9 0 1 1-.4-1.75c5.5-1.26 10.24-.73 14.06 1.6.42.26.55.8.3 1.25Zm1.47-3.27a1.12 1.12 0 0 1-1.54.37c-3.89-2.39-9.82-3.08-14.42-1.69a1.12 1.12 0 1 1-.65-2.15c5.25-1.59 11.8-.82 16.28 1.93.53.32.7 1.02.33 1.54Zm.13-3.4C18.46 8.1 10.7 7.83 6.3 9.17a1.35 1.35 0 0 1-.78-2.58c5.05-1.53 13.63-1.22 19 1.96a1.35 1.35 0 0 1-1.42 2.3Z" />
    </FillIcon>
  );
}

export function Code2({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </StrokeIcon>
  );
}

export function Cpu({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
    </StrokeIcon>
  );
}

export function GraduationCap({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5" />
      <path d="M22 10v6" />
    </StrokeIcon>
  );
}

export function Sparkles({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </StrokeIcon>
  );
}

export function ExternalLink({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
    </StrokeIcon>
  );
}

export function Trash2({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6 18 20H6L5 6" />
      <path d="M10 11v5M14 11v5" />
    </StrokeIcon>
  );
}

export function Heart({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z" />
    </StrokeIcon>
  );
}

export function Send({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M22 2 11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7Z" />
    </StrokeIcon>
  );
}

export function CalendarDays({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </StrokeIcon>
  );
}

export function Briefcase({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </StrokeIcon>
  );
}

export function Award({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
    </StrokeIcon>
  );
}

export function ChevronDown({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="m6 9 6 6 6-6" />
    </StrokeIcon>
  );
}

export function Quote({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v7a4 4 0 0 1-4 4" />
      <path d="M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v7a4 4 0 0 1-4 4" />
    </StrokeIcon>
  );
}

export function Music2({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </StrokeIcon>
  );
}

export function MessageSquare({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
    </StrokeIcon>
  );
}

export function Users({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </StrokeIcon>
  );
}

export function Camera({ className, ...props }) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" />
      <circle cx="12" cy="13" r="4" />
    </StrokeIcon>
  );
}

export const socialIcons = {
  youtube: Youtube,
  github: Github,
  instagram: Instagram,
  tiktok: Tiktok,
  spotify: Spotify,
};
