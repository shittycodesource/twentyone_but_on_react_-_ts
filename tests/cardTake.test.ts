import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { canTakeCard } from '../src/game/gameRules.ts';

test('player can take a card below 21', () => {
    assert.equal(canTakeCard([5, 7]), true);
    assert.equal(canTakeCard([10, 5]), true);
    assert.equal(canTakeCard([10, 10]), true);
    assert.equal(canTakeCard([]), true);
});

test('player cannot take a card after reaching or exceeding 21', () => {
    assert.equal(canTakeCard([10, 10, 1]), false);
    assert.equal(canTakeCard([11, 10]), false);
});
