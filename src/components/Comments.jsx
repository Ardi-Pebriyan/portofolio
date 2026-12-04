import { useEffect, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { cn } from "../lib/cn";
import {
  formatRelativeTime,
  readFileAsDataUrl,
  uid,
} from "../lib/format";
import {
  Camera,
  Heart,
  MessageSquare,
  Send,
  Trash2,
  Users,
  X,
} from "./icons";
import Avatar from "./ui/Avatar";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";

const STORAGE_KEY = "ardi.guestbook.v1";
const LIKES_KEY = "ardi.guestbook.liked.v1";
const MAX_PHOTO_SIZE = 600 * 1024;

const seedComments = [
  {
    id: "seed-raka",
    name: "Raka Maulana",
    message:
      "Portofolionya rapi banget, Ar! Bagian MIVEND bikin penasaran — semoga makin banyak proyek yang bisa dibagikan.",
    avatar: "",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    likes: 4,
  },
  {
    id: "seed-dinda",
    name: "Dinda",
    message:
      "Suka sama bagian Music Vibe dan cerita di About. Sukses terus buat PPLG-nya!",
    avatar: "",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    likes: 2,
  },
];

export default function Comments() {
  const [storedComments, setStoredComments] = useLocalStorage(STORAGE_KEY, seedComments);
  const [likedIds, setLikedIds] = useLocalStorage(LIKES_KEY, []);
  const [form, setForm] = useState({ name: "", message: "" });
  const [avatar, setAvatar] = useState("");
  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState("");
  const [status, setStatus] = useState("");

  const comments = Array.isArray(storedComments) ? storedComments : [];
  const safeLikedIds = Array.isArray(likedIds) ? likedIds : [];

  useEffect(() => {
    if (!status) return undefined;
    const timeout = setTimeout(() => setStatus(""), 4000);
    return () => clearTimeout(timeout);
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handlePhoto = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("File harus berupa gambar (JPG, PNG, atau WebP).");
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setPhotoError("Ukuran foto maksimal 600 KB agar tetap ringan.");
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setAvatar(dataUrl);
      setPhotoError("");
    } catch (error) {
      setPhotoError(error.message ?? "Gagal membaca gambar.");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Nama wajib diisi.";
    else if (form.name.trim().length < 2) nextErrors.name = "Nama minimal 2 karakter.";

    if (!form.message.trim()) nextErrors.message = "Tulis komentar dulu, ya.";
    else if (form.message.trim().length < 3)
      nextErrors.message = "Komentar minimal 3 karakter.";

    setErrors(nextErrors);

    const firstError = ["name", "message"].find((field) => nextErrors[field]);
    if (firstError) {
      document.getElementById(`guestbook-${firstError}`)?.focus();
      return;
    }

    const comment = {
      id: uid("comment"),
      name: form.name.trim().slice(0, 40),
      message: form.message.trim().slice(0, 400),
      avatar,
      createdAt: new Date().toISOString(),
      likes: 0,
    };

    setStoredComments((current) => {
      const list = Array.isArray(current) ? current : [];
      return [comment, ...list];
    });
    setForm({ name: "", message: "" });
    setAvatar("");
    setPhotoError("");
    setErrors({});
    setStatus("Komentar berhasil ditambahkan ke guestbook.");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Hapus komentar ini dari guestbook?")) return;
    setStoredComments((current) =>
      (Array.isArray(current) ? current : []).filter((comment) => comment.id !== id),
    );
    setStatus("Komentar dihapus.");
  };

  const toggleLike = (id) => {
    const liked = safeLikedIds.includes(id);
    setStoredComments((current) =>
      (Array.isArray(current) ? current : []).map((comment) =>
        comment.id === id
          ? {
              ...comment,
              likes: Math.max(0, (comment.likes ?? 0) + (liked ? -1 : 1)),
            }
          : comment,
      ),
    );
    setLikedIds(
      liked ? safeLikedIds.filter((item) => item !== id) : [...safeLikedIds, id],
    );
  };

  const sortedComments = [...comments].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <section id="guestbook" aria-labelledby="guestbook-title" className="relative scroll-mt-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Guestbook"
          title={
            <span id="guestbook-title">
              Tinggalkan <span className="text-gradient">jejak</span> kamu.
            </span>
          }
          description="Sapa, beri masukan, atau titip pesan. Guestbook ini tersimpan lokal di browser — jadi komentarmu hanya terlihat olehmu di perangkat ini."
        />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[0.86fr_1.14fr]">
          <Reveal>
            <form onSubmit={handleSubmit} className="glass rounded-3xl p-5 sm:p-6" noValidate>
              <div className="mb-5 flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-soft/10 text-violet-soft">
                  <MessageSquare className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-cream">
                    Tulis komentar
                  </h3>
                  <p className="mt-0.5 text-[10.5px] text-muted">
                    Boleh sertakan foto profil, maksimal 600 KB.
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="guestbook-name" className="field-label">
                  Nama
                </label>
                <input
                  id="guestbook-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={40}
                  placeholder="Nama atau panggilanmu"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "guestbook-name-error" : undefined}
                  className="field-input"
                />
                {errors.name ? (
                  <p id="guestbook-name-error" role="alert" className="mt-1.5 text-[11px] text-crimson-soft">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <label htmlFor="guestbook-message" className="field-label">
                    Komentar
                  </label>
                  <span className="mb-2 font-mono text-[9px] text-muted/50">
                    {form.message.length}/400
                  </span>
                </div>
                <textarea
                  id="guestbook-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  maxLength={400}
                  placeholder="Apa pendapatmu tentang portofolio ini?"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "guestbook-message-error" : undefined}
                  className="field-input resize-none"
                />
                {errors.message ? (
                  <p id="guestbook-message-error" role="alert" className="mt-1.5 text-[11px] text-crimson-soft">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <span className="field-label">Foto profil (opsional)</span>
                <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/12 bg-white/[0.02] p-3">
                  {avatar ? (
                    <div className="relative">
                      <Avatar name={form.name || "Kamu"} src={avatar} size="sm" ring={false} />
                      <button
                        type="button"
                        onClick={() => setAvatar("")}
                        aria-label="Hapus foto profil"
                        className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full border border-white/15 bg-ink text-muted transition hover:text-crimson-soft"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-muted">
                      <Camera className="h-4 w-4" />
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="guestbook-photo"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-3 py-1.5 text-[10.5px] font-medium text-cream/85 transition hover:border-violet-soft/40 hover:bg-white/[0.07]"
                    >
                      <Camera className="h-3 w-3" />
                      {avatar ? "Ganti foto" : "Pilih foto"}
                    </label>
                    <input
                      id="guestbook-photo"
                      type="file"
                      accept="image/*"
                      onChange={handlePhoto}
                      className="sr-only"
                    />
                    <p className="mt-1.5 text-[9.5px] leading-relaxed text-muted/60">
                      Disimpan sebagai data lokal di browser ini.
                    </p>
                  </div>
                </div>
                {photoError ? (
                  <p role="alert" className="mt-1.5 text-[11px] text-crimson-soft">
                    {photoError}
                  </p>
                ) : null}
              </div>

              <Button type="submit" size="lg" icon={Send} iconPosition="left" className="mt-5 w-full">
                Kirim Komentar
              </Button>

              <p aria-live="polite" className="mt-3 min-h-4 text-center text-[10.5px] text-emerald-300">
                {status}
              </p>
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex items-center justify-between gap-3 px-1">
              <h3 className="flex items-center gap-2 font-display text-[15px] font-semibold text-cream">
                <Users className="h-4 w-4 text-violet-soft" />
                {comments.length} komentar
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                local only
              </span>
            </div>

            {sortedComments.length > 0 ? (
              <ul className="mt-3 space-y-3">
                {sortedComments.map((comment) => {
                  const liked = safeLikedIds.includes(comment.id);
                  return (
                    <li key={comment.id}>
                      <article className="glass card-lift rounded-2xl p-4">
                        <div className="flex items-start gap-3">
                          <Avatar
                            name={comment.name}
                            src={comment.avatar || undefined}
                            size="sm"
                            ring={false}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <p className="max-w-full truncate text-[12.5px] font-semibold text-cream">
                                {comment.name}
                              </p>
                              <span className="font-mono text-[9px] text-muted/60">
                                {formatRelativeTime(comment.createdAt)}
                              </span>
                            </div>

                            <p className="mt-1.5 whitespace-pre-wrap break-words text-[12.5px] leading-relaxed text-muted">
                              {comment.message}
                            </p>

                            <div className="mt-3 flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => toggleLike(comment.id)}
                                aria-pressed={liked}
                                aria-label={`${liked ? "Batalkan suka" : "Sukai"} komentar ${comment.name}`}
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] transition",
                                  liked
                                    ? "bg-crimson/10 text-crimson-soft"
                                    : "text-muted hover:bg-white/5 hover:text-cream",
                                )}
                              >
                                <Heart
                                  className="h-3.5 w-3.5"
                                  fill={liked ? "currentColor" : "none"}
                                />
                                {comment.likes ?? 0}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDelete(comment.id)}
                                aria-label={`Hapus komentar ${comment.name}`}
                                className="inline-flex items-center gap-1 text-[10px] text-muted/50 transition hover:text-crimson-soft"
                              >
                                <Trash2 className="h-3 w-3" />
                                Hapus
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="mt-3 grid place-items-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-12 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-violet-soft/10 text-violet-soft">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <p className="mt-4 text-sm font-medium text-cream">Belum ada komentar</p>
                <p className="mt-1 max-w-xs text-[11.5px] leading-relaxed text-muted">
                  Jadilah yang pertama meninggalkan jejak di guestbook ini.
                </p>
              </div>
            )}

            <p className="mt-4 px-1 text-[10.5px] leading-relaxed text-muted/50">
              Catatan: semua komentar disimpan di localStorage perangkat ini, bukan di server. Membersihkan data browser akan menghapus guestbook.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
