import { useCallback, useEffect, useState } from "react";
import { profile } from "../data/profile";
import { isValidEmail } from "../lib/format";
import { cn } from "../lib/cn";
import {
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Send,
  socialIcons,
  Sparkles,
} from "./icons";
import Avatar from "./ui/Avatar";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Toast from "./ui/Toast";

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateField(field, value) {
  const trimmed = value.trim();

  if (field === "name") {
    if (!trimmed) return "Nama wajib diisi.";
    if (trimmed.length < 2) return "Nama minimal 2 karakter.";
  }

  if (field === "email") {
    if (!trimmed) return "Email wajib diisi.";
    if (!isValidEmail(trimmed)) return "Format email belum benar.";
  }

  if (field === "message") {
    if (!trimmed) return "Pesan wajib diisi.";
    if (trimmed.length < 10) return "Ceritakan sedikit lebih detail (min. 10 karakter).";
  }

  return "";
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);

  const closeToast = useCallback(() => setToast(""), []);

  useEffect(() => {
    if (!copied) return undefined;
    const timeout = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timeout);
  }, [copied]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!value.trim() && name !== "subject") return;
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const fields = ["name", "email", "message"];
    const nextErrors = fields.reduce((accumulator, field) => {
      const message = validateField(field, values[field]);
      if (message) accumulator[field] = message;
      return accumulator;
    }, {});

    setErrors(nextErrors);

    const firstError = fields.find((field) => nextErrors[field]);
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    const subject = encodeURIComponent(
      values.subject.trim() || `Halo dari ${values.name.trim()} — via portofolio`,
    );
    const body = encodeURIComponent(
      `Nama: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setToast("Draf email dibuka di aplikasi emailmu. Tinggal tekan kirim.");
  };

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API tidak tersedia.");
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setToast("Alamat email berhasil disalin.");
    } catch {
      setToast(`Salin manual: ${profile.email}`);
    }
  };

  const fieldError = (field) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} role="alert" className="mt-1.5 text-[11px] text-crimson-soft">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title={
            <span id="contact-title">
              Punya ide? Mari{" "}
              <span className="text-gradient">ngobrol</span>.
            </span>
          }
          description="Terbuka untuk kolaborasi proyek, diskusi teknologi, atau sekadar bertukar cerita tentang web dan IoT. Pilih cara yang paling nyaman."
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          <Reveal>
            <div className="glass rounded-3xl p-5 sm:p-7">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-cream">Kirim pesan</h3>
                  <p className="mt-1 text-[11.5px] text-muted">
                    Isi form ini dan aplikasi emailmu akan terbuka otomatis.
                  </p>
                </div>
                <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  reply 1–2 hari
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Nama
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="name"
                      maxLength={60}
                      placeholder="Nama kamu"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className="field-input"
                    />
                    {fieldError("name")}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="email"
                      maxLength={80}
                      placeholder="nama@email.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className="field-input"
                    />
                    {fieldError("email")}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-subject" className="field-label">
                    Subjek <span className="text-muted/50">(opsional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={handleChange}
                    maxLength={80}
                    placeholder="Kolaborasi, pertanyaan, atau ide proyek"
                    className="field-input"
                  />
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="contact-message" className="field-label">
                      Pesan
                    </label>
                    <span className="mb-2 font-mono text-[9px] text-muted/50">
                      {values.message.length}/800
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={800}
                    placeholder="Ceritakan ide atau kebutuhanmu di sini..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className="field-input resize-none"
                  />
                  {fieldError("message")}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[10.5px] leading-relaxed text-muted/60">
                    Tidak ada data yang disimpan di server. Pesan dikirim lewat emailmu.
                  </p>
                  <Button type="submit" size="lg" icon={Send} iconPosition="left" className="w-full sm:w-auto">
                    Kirim Pesan
                  </Button>
                </div>
              </form>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-4">
            <div className="glass relative overflow-hidden rounded-3xl p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-neon/20 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <Avatar name={profile.name} size="sm" status />
                <div className="min-w-0">
                  <p className="font-display text-[15px] font-semibold text-cream">{profile.name}</p>
                  <p className="mt-0.5 truncate text-[10.5px] text-muted">{profile.title}</p>
                </div>
              </div>

              <div className="relative mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 text-left transition hover:border-violet-soft/30 hover:bg-white/[0.05]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-soft/10 text-violet-soft">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/60">
                      email
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-cream/85">
                      {profile.email}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-md transition",
                      copied ? "text-emerald-300" : "text-muted group-hover:text-cream",
                    )}
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </span>
                </button>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-crimson/10 text-crimson-soft">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/60">
                      lokasi
                    </p>
                    <p className="mt-0.5 truncate text-[12px] text-cream/85">{profile.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-300/10 text-amber-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted/60">
                      sekolah
                    </p>
                    <p className="mt-0.5 truncate text-[12px] text-cream/85">{profile.school}</p>
                  </div>
                </div>
              </div>

              <div className="relative mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] p-3 text-[11px] leading-relaxed text-emerald-100/70">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                {profile.availabilityNote}
              </div>
            </div>

            <div className="glass rounded-3xl p-4 sm:p-5">
              <p className="px-1 font-mono text-[9px] uppercase tracking-[0.22em] text-muted/60">
                sosial media
              </p>
              <ul className="mt-2.5 space-y-1">
                {profile.socials.map((social) => {
                  const Icon = socialIcons[social.id];
                  if (!Icon) return null;
                  return (
                    <li key={social.id}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/[0.04]"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-cream/70 transition group-hover:border-violet-soft/30 group-hover:text-violet-soft">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[12px] font-medium text-cream/85">
                            {social.label}
                          </span>
                          <span className="mt-0.5 block truncate text-[10.5px] text-muted">
                            {social.handle}
                          </span>
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted/50 transition group-hover:text-violet-soft" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <Toast message={toast} onClose={closeToast} />
    </section>
  );
}
