import { getCardsTotal } from './cards.ts';
import type { CardValue, Winner } from './types.ts';

export function canTakeCard(cards: readonly CardValue[], limit = 21): boolean {
    return getCardsTotal(cards) < limit;
}

export function decideWinner(
    playerTotal: number,
    botTotal: number,
    limit = 21,
): Winner {
    if (playerTotal > limit && botTotal > limit) {
        return 'draw';
    }

    if (playerTotal > limit) {
        return 'bot';
    }

    if (botTotal > limit) {
        return 'player';
    }

    if (playerTotal === botTotal) {
        return 'draw';
    }

    return playerTotal > botTotal ? 'player' : 'bot';
}
