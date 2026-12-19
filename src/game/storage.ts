import {
    DECK_VALUES,
    type CardValue,
    type GameSave,
    type PlayerState,
} from './types.ts';

const STORAGE_KEY = 'twentyooooone';

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isCardArray(value: unknown): value is CardValue[] {
    return (
        Array.isArray(value) &&
        value.every(
            (card): card is CardValue =>
                typeof card === 'number' &&
                Number.isInteger(card) &&
                (DECK_VALUES as readonly number[]).includes(card),
        ) &&
        new Set(value).size === value.length
    );
}

function isPlayerState(value: unknown): value is PlayerState {
    if (!isRecord(value)) {
        return false;
    }

    return (
        typeof value['health'] === 'number' &&
        Number.isFinite(value['health']) &&
        isCardArray(value['cards']) &&
        Array.isArray(value['specials']) &&
        value['specials'].every(
            (special) => typeof special === 'number' && Number.isFinite(special),
        )
    );
}

function isCompleteDeck(usedCards: CardValue[], unusedCards: CardValue[]): boolean {
    const combinedCards = [...usedCards, ...unusedCards];

    return (
        combinedCards.length === DECK_VALUES.length &&
        new Set(combinedCards).size === DECK_VALUES.length &&
        DECK_VALUES.every((card) => combinedCards.includes(card))
    );
}

export function isValidGameSave(value: unknown): value is GameSave {
    if (!isRecord(value)) {
        return false;
    }

    const {
        round,
        isPlayersTurn,
        passCounter,
        player,
        botState,
        usedCards,
        unusedCards,
    } = value;

    if (
        typeof round !== 'number' ||
        !Number.isInteger(round) ||
        round < 0 ||
        typeof isPlayersTurn !== 'boolean' ||
        typeof passCounter !== 'number' ||
        !Number.isInteger(passCounter) ||
        passCounter < 0 ||
        passCounter > 2 ||
        !isPlayerState(player) ||
        !isPlayerState(botState) ||
        !isCardArray(usedCards) ||
        !isCardArray(unusedCards)
    ) {
        return false;
    }

    const dealtCards = [...player.cards, ...botState.cards];

    return (
        dealtCards.length === usedCards.length &&
        dealtCards.every((card) => usedCards.includes(card)) &&
        new Set(dealtCards).size === dealtCards.length &&
        isCompleteDeck(usedCards, unusedCards)
    );
}

export function saveGame(save: GameSave): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
    }
}

export function loadGame(): GameSave | null {
    let rawSave: string | null;

    try {
        rawSave = window.localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }

    if (rawSave === null) {
        return null;
    }

    try {
        const parsedSave: unknown = JSON.parse(rawSave);

        if (isValidGameSave(parsedSave)) {
            return parsedSave;
        }
    } catch {
    }

    clearSave();
    return null;
}

export function clearSave(): void {
    try {
        window.localStorage.removeItem(STORAGE_KEY);
    } catch {
    }
}
