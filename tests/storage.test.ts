import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { isValidGameSave } from '../src/game/storage.ts';
import type { GameSave } from '../src/game/types.ts';

const validSave: GameSave = {
    round: 1,
    isPlayersTurn: true,
    passCounter: 0,
    player: { health: 1000, cards: [3], specials: [] },
    botState: { health: 1000, cards: [7], specials: [] },
    usedCards: [3, 7],
    unusedCards: [1, 2, 4, 5, 6, 8, 9, 10, 11],
};

test('accepts a complete and valid save', () => {
    assert.equal(isValidGameSave(validSave), true);
});

test('rejects malformed or incomplete save data', () => {
    assert.equal(isValidGameSave(null), false);
    assert.equal(isValidGameSave('{broken json'), false);
    assert.equal(isValidGameSave({ ...validSave, round: -1 }), false);
    assert.equal(isValidGameSave({ ...validSave, passCounter: 3 }), false);
    assert.equal(
        isValidGameSave({ ...validSave, unusedCards: [1, 2, 4] }),
        false,
    );
    assert.equal(
        isValidGameSave({
            ...validSave,
            player: { ...validSave.player, cards: [3, 3] },
        }),
        false,
    );
});
