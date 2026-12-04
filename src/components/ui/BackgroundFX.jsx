export default function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute -left-40 -top-48 h-[40rem] w-[40rem] animate-aurora rounded-full bg-violet-neon/20 blur-[130px]" />
      <div className="absolute -right-52 top-1/4 h-[36rem] w-[36rem] animate-aurora rounded-full bg-crimson/10 blur-[140px] [animation-delay:-7s]" />
      <div className="absolute -bottom-56 left-1/3 h-[34rem] w-[34rem] animate-aurora rounded-full bg-violet-deep/30 blur-[140px] [animation-delay:-13s]" />
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_10%,#030014_72%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-neon/40 to-transparent" />
    </div>
  );
}
