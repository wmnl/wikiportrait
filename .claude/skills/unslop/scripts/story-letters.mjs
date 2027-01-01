// Split one word of a swap's new text into the pieces that roll in one
// after another. story.mjs puts this function's source into the page, so it
// must not use anything from outside its own body.
//
// A letter on screen can be more than one code point: a Devanagari, Bengali
// or Tamil vowel sign or virama on its consonant, a Thai vowel or tone mark,
// an accent typed as a combining mark, an emoji with a skin tone, a flag.
// Each piece is its own inline-block, and a mark split from its letter
// renders on a dotted circle, so split into grapheme clusters, the letters a
// reader sees, not code points.
export function letterPieces(word) {
  // Arabic and other joining scripts break apart when split per letter, so animate them per word
  if (/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(word)) return [word];
  return Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(word), (piece) => piece.segment);
}
