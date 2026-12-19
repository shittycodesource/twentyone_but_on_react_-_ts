import { getCardsTotal, getUnusedCardsMedian } from './cards.ts';

/** Returns 1 when the bot takes a card and 0 when it passes. */
export function decideBotMove(
    botCards: readonly number[],
    unusedCards: readonly number[],
    limit = 21,
): 0 | 1 {
    const median = getUnusedCardsMedian(unusedCards);

    if (median === undefined) {
        return 0;
    }

    return getCardsTotal(botCards) + median < limit ? 1 : 0;
}
