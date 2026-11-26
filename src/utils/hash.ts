/**
 * Short, stable FNV-1a hash of a string (not cryptographic).
 * @param text - Text to hash.
 * @returns Base-36 hash, e.g. "1k3v9xq".
 */
export const hash = (text: string): string => {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
        h ^= text.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36);
};
