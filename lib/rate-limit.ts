/**
 * Pembatas laju per-IP, di memori proses. Menahan pengiriman formulir
 * bertubi-tubi ke endpoint publik `/api/contact` dan `/api/admissions`.
 *
 * Tanpa dependency baru — CLAUDE.md §1.2 melarang menambah paket sebelum
 * terbukti cara bawaan tidak cukup, dan untuk kebutuhan ini `Map` sudah cukup.
 *
 * BATASNYA, supaya tidak dikira lebih kuat dari kenyataannya:
 * - Hitungannya per proses. Bila situs dijalankan multi-instance, tiap
 *   instance punya hitungan sendiri, jadi batas efektifnya berlipat.
 * - Hilang saat proses restart.
 * - IP diambil dari header proxy, yang bisa dipalsukan bila situs TIDAK
 *   berada di belakang proxy tepercaya. Di VPS Jagoan Hosting (target deploy
 *   menurut docs/COMPETITION_GUIDE.md §5) situs berada di belakang Nginx,
 *   jadi header ini berasal dari proxy sendiri.
 *
 * Ini penahan spam kasar, bukan pertahanan terhadap penyerang sungguhan.
 * Untuk itu perlu pembatas di tingkat Nginx atau WAF.
 */
type Hit = { count: number; resetAt: number };

const hits = new Map<string, Hit>();

/** Buang entri kedaluwarsa supaya Map tidak tumbuh tanpa batas. */
function sweep(now: number) {
  for (const [key, hit] of hits) {
    if (hit.resetAt <= now) hits.delete(key);
  }
}

export function rateLimit(
  key: string,
  { limit = 5, windowMs = 10 * 60 * 1000 } = {}
): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();

  // Sapu sesekali saja — menyapu tiap permintaan boros untuk Map besar.
  if (hits.size > 500) sweep(now);

  const hit = hits.get(key);

  if (!hit || hit.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfterSec: 0 };
  }

  hit.count += 1;

  if (hit.count > limit) {
    return {
      ok: false,
      retryAfterSec: Math.max(1, Math.ceil((hit.resetAt - now) / 1000)),
    };
  }

  return { ok: true, retryAfterSec: 0 };
}

/**
 * IP pengirim. `x-forwarded-for` bisa berisi rantai "klien, proxy1, proxy2";
 * yang pertama adalah klien asli. Bila tidak ada header sama sekali (mis.
 * dijalankan langsung tanpa proxy), semua permintaan jatuh ke satu ember
 * "unknown" — sengaja ketat, bukan longgar.
 */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
