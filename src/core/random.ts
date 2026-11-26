/** Returns a number in [0, 1), like Math.random. */
export type Rng = () => number;

/**
 * Shuffled copy of an array (Fisher-Yates).
 * @param items - Items to shuffle, not modified.
 * @param rng - Random source, injectable for tests.
 */
export const shuffle = <T>(items: readonly T[], rng: Rng = Math.random): T[] => {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};

/**
 * Deterministic random source (mulberry32) - same seed, same sequence.
 * @param seed - Any integer.
 */
export const seededRng = (seed: number): Rng => {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};
