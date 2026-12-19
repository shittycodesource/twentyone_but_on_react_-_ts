import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { decideBotMove } from '../src/game/bot.ts';

const unusedCards = [1, 2, 3, 4, 5] as const;

test('bot takes card when sum and median are below the limit', () => {
    assert.equal(decideBotMove([5, 4], unusedCards, 21), 1);
});

test('bot passes when sum and median equal the limit', () => {
    assert.equal(decideBotMove([10, 5], unusedCards, 18), 0);
});

test('bot passes when sum and median exceed the limit', () => {
    assert.equal(decideBotMove([15, 5], unusedCards, 21), 0);
});

test('bot takes a card when its current sum is low', () => {
    assert.equal(decideBotMove([3], unusedCards, 21), 1);
});

test('bot passes when it is already at the limit', () => {
    assert.equal(decideBotMove([21], unusedCards, 21), 0);
});

test('bot uses the middle card of the free deck as its median', () => {
    assert.equal(decideBotMove([10], [1, 2, 10, 11, 12], 21), 1);
});

test('bot passes when median would make it exceed the limit', () => {
    assert.equal(decideBotMove([15], [1, 2, 10, 11, 12], 21), 0);
});

test('bot takes card when sum plus median is one below limit', () => {
    assert.equal(decideBotMove([10], [1, 2, 10, 11, 12], 21), 1);
});

test('bot passes when sum plus median is exactly one above limit', () => {
    assert.equal(decideBotMove([11], [1, 2, 10, 11, 12], 21), 0);
});

test('bot passes when free deck is empty', () => {
    assert.equal(decideBotMove([10], [], 21), 0);
});
