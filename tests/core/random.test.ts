import { describe, it, expect } from 'vitest';
import { seededRng, shuffle } from '@/core/random';

describe('shuffle', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];

    it('keeps all items and does not modify the input', () => {
        const result = shuffle(items, seededRng(1));
        expect([...result].sort()).toEqual(items);
        expect(items).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    });

    it('is deterministic with a seeded random source', () => {
        expect(shuffle(items, seededRng(42))).toEqual(shuffle(items, seededRng(42)));
        expect(shuffle(items, seededRng(1))).not.toEqual(shuffle(items, seededRng(2)));
    });

    it('handles empty and single item arrays', () => {
        expect(shuffle([], seededRng(1))).toEqual([]);
        expect(shuffle(['x'], seededRng(1))).toEqual(['x']);
    });
});
