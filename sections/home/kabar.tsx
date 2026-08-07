import Link from "next/link";
import { MediaFrame } from "@/components/shared/media-frame";
import { news } from "@/lib/data/news";

/**
 * SECTION — KABAR. Rebuilt to Home.dc.html's three-card grid (was a
 * lead+list broadsheet). `lib/data/news.ts` is intentionally empty — six
 * fabricated articles (including an invented university partnership) were
 * removed in an earlier sprint, see that file's header note — so this
 * still renders the honest empty state instead of the design's three
 * fabricated headlines ("Gelombang 1 SPMB 2026/2027 resmi dibuka", etc.,
 * none of which exist as real published posts).
 */
export function KabarSection() {
  return (
    <section className="pad-normal border-t border-line bg-white">
      <div className="container-hp">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow-hp text-gold-600">Berita &amp; Agenda</p>
            <h2 className="font-sans mt-3.5 text-[26px] leading-[1.15] font-medium tracking-[-0.01em] text-primary-800 md:text-[36px]">
              Kabar dari kampus
            </h2>
          </div>
          {news.length > 0 && (
            <Link
              href="/news"
              className="text-[15px] font-bold text-primary-800 transition-colors hover:text-gold-600"
            >
              Semua berita →
            </Link>
          )}
        </div>

        {news.length === 0 ? (
          <p className="mt-10 max-w-2xl border-t border-line pt-6 text-[15px] leading-relaxed text-slate-blue">
            Belum ada kabar yang dipublikasikan di situs ini. Arsip berita
            resmi sekolah sedang dihimpun bersama humas — halaman ini akan
            terisi begitu artikel aslinya tersedia.
          </p>
        ) : (
          <div className="mt-9 grid gap-6 md:grid-cols-3">
            {news.slice(0, 3).map((post) => (
              <article key={post.slug}>
                <Link href={`/news/${post.slug}`} className="group block">
                  {/* MediaFrame kini ber-radius 18px secara bawaan (seluruh
                      situs sudah pindah ke sistem navy/gold), jadi pembungkus
                      ini tinggal mengunci kliping untuk isi apa pun yang
                      nanti menggantikannya. */}
                  <div className="overflow-hidden rounded-2xl">
                    <MediaFrame ratio="editorial" caption={post.image.alt} />
                  </div>
                  <p className="eyebrow-hp mt-4 text-[12px] text-gold-600">
                    {post.date} · {post.category}
                  </p>
                  <h3 className="mt-2 text-[19px] leading-tight font-extrabold text-primary-800 group-hover:text-gold-600">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-slate-blue">
                    {post.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
