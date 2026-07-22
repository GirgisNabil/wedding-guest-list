// Arabic-aware name matching. Instead of comparing text byte-for-byte, we:
//  1) normalize spelling variants that are really the same letter
//     (أ/إ/آ → ا, ى → ي, ة → ه, hamza forms, tashkeel/tatweel), then
//  2) measure similarity with edit distance, so near-duplicates like
//     "صلاح صافي" vs "صلاح صفي" are detected as probably the same person.

export function normalizeArabic(input: string): string {
  return (input ?? "")
    .trim()
    // remove tashkeel (harakat) + superscript alef
    .replace(/[ً-ْٰ]/g, "")
    // remove tatweel (ـ)
    .replace(/ـ/g, "")
    // unify alef variants (آ أ إ ٱ) → ا
    .replace(/[آأإٱ]/g, "ا")
    // alef maqsura (ى) → ya (ي)
    .replace(/ى/g, "ي")
    // ta marbuta (ة) → ha (ه)
    .replace(/ة/g, "ه")
    // hamza on waw/ya (ؤ ئ) → bare hamza, then drop all bare hamza
    .replace(/[ؤئ]/g, "ء")
    .replace(/ء/g, "")
    // collapse elongated/repeated letters: صاااافي → صافي, so stretching a
    // letter for emphasis doesn't create a "different" name
    .replace(/(.)\1+/g, "$1")
    // collapse whitespace and lowercase (for any latin chars)
    .replace(/\s+/g, " ")
    .toLowerCase();
}

// Levenshtein edit distance (number of single-char insert/delete/substitute).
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
      curr[j] = Math.min(
        prev[j] + 1, // deletion
        curr[j - 1] + 1, // insertion
        prev[j - 1] + cost // substitution
      );
    }
    prev = curr;
  }
  return prev[n];
}

// Similarity in 0..1 after Arabic normalization (1 = identical).
export function nameSimilarity(a: string, b: string): number {
  const x = normalizeArabic(a);
  const y = normalizeArabic(b);
  if (!x || !y) return 0;
  if (x === y) return 1;
  const maxLen = Math.max(x.length, y.length);
  return maxLen === 0 ? 1 : 1 - editDistance(x, y) / maxLen;
}

// Above this, two names are treated as the same person (with a warning).
// 0.8 catches a one-letter difference in a typical full name while keeping
// clearly different names (e.g. أحمد vs محمد) apart.
export const SIMILARITY_THRESHOLD = 0.8;
