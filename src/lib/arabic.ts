// Arabic-aware name matching. Instead of comparing text byte-for-byte we
//   1) normalize every spelling variant that's really the "same" name, then
//   2) score similarity with two signals — whole-string edit distance AND
//      token containment — so we catch typos, missing/extra letters, word
//      reordering, and dropped/added middle names, while NOT flagging two
//      different people who merely share a common first name.

// ---- 1) Normalization ------------------------------------------------------
// Handles, in order: zero-width/bidi control chars; tashkeel (harakat),
// dagger alef, tatweel; alef variants آأإٱ→ا; hamza carriers ؤ→و, ئ→ي and
// standalone ء dropped (عائشة=عايشة, علاء=علا); yeh ى/ی→ي; kaf ک/ڪ→ك;
// ta marbuta ة→ه (فاطمة=فاطمه); strip non-letters (digits/punctuation);
// collapse repeated/elongated letters (صاااافي→صافي); collapse whitespace.
export function normalizeArabic(input: string): string {
  return (input ?? "")
    .trim()
    .replace(/[​-‏‪-‮⁦-⁩﻿]/g, "")
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/ـ/g, "")
    .replace(/[آأإٱٲٳ]/g, "ا") // آأإٱ → ا
    .replace(/ؤ/g, "و") // ؤ → و
    .replace(/ئ/g, "ي") // ئ → ي
    .replace(/ء/g, "") // ء → drop
    .replace(/[ىیيے]/g, "ي") // ى/ی/ے → ي
    .replace(/[کڪك]/g, "ك") // ک/ڪ → ك
    .replace(/[ةۀہۂە]/g, "ه") // ة/ہ → ه
    .replace(/[^\p{L}\s]/gu, "")
    .replace(/(.)\1+/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

// ---- 2) Similarity ---------------------------------------------------------

// Levenshtein edit distance (single-char insert / delete / substitute).
export function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const curr = [i];
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[n];
}

function ratio(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  return 1 - editDistance(a, b) / Math.max(a.length, b.length);
}

// Similarity in 0..1 after Arabic normalization (1 = identical).
export function nameSimilarity(a: string, b: string): number {
  const x = normalizeArabic(a);
  const y = normalizeArabic(b);
  if (!x || !y) return 0;
  if (x === y) return 1;

  // Signal A — whole string: typos, missing/extra letters, elongation.
  let best = ratio(x, y);

  // Signal B — token containment: every token of the SHORTER name must have a
  // close match somewhere in the longer name. Catches word reordering and a
  // dropped/added middle name, but a single shared first name is NOT enough
  // (the other tokens drag the minimum down), so different people who share a
  // first name stay separate.
  const xt = x.split(" ").filter(Boolean);
  const yt = y.split(" ").filter(Boolean);
  if (xt.length > 1 || yt.length > 1) {
    const [short, long] = xt.length <= yt.length ? [xt, yt] : [yt, xt];
    let minToken = 1;
    for (const ts of short) {
      let bestToken = 0;
      for (const tl of long) bestToken = Math.max(bestToken, ratio(ts, tl));
      minToken = Math.min(minToken, bestToken);
    }
    best = Math.max(best, minToken);
  }

  return best;
}

// Whether two names normalize to exactly the same string (a "hard" duplicate).
export function isExactArabicMatch(a: string, b: string): boolean {
  return normalizeArabic(a) === normalizeArabic(b);
}

// At/above this similarity, two names are treated as the same person (a warning
// the user can dismiss). 0.65 catches most real misspellings; the token signal
// keeps different people who share a first name apart.
export const SIMILARITY_THRESHOLD = 0.65;
