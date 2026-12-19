import { DECK_VALUES, type CardValue, type DeckState } from './types.ts';

export function createDeck(): DeckState {
    return {
        usedCards: [],
        unusedCards: [...DECK_VALUES],
    };
}

export function drawRandomCard(
    deck: DeckState,
    random: () => number = Math.random,
): { card: CardValue; deck: DeckState } | null {
    if (deck.unusedCards.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(random() * deck.unusedCards.length);
    const card = deck.unusedCards[randomIndex];

    if (card === undefined) {
        return null;
    }

    return {
        card,
        deck: {
            usedCards: [...deck.usedCards, card],
            unusedCards: deck.unusedCards.filter((unusedCard) => unusedCard !== card),
        },
    };
}

export function getCardsTotal(cards: readonly number[]): number {
    return cards.reduce((total, card) => total + card, 0);
}

export function getUnusedCardsMedian(cards: readonly number[]): number | undefined {
    return cards[Math.floor(cards.length / 2)];
}
