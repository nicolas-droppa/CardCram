/**
 * Lowercase text without diacritics, for search ("Čo je ACID" -> "co je acid").
 * @param text - Text to normalize.
 */
export const normalizeText = (text: string): string =>
    text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
