export const GAME_LIMIT = 21;
export const DECK_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

export type CardValue = (typeof DECK_VALUES)[number];
export type Winner = 'player' | 'bot' | 'draw';
export type GameEnding = 'stare' | 'goomba' | null;
export type DialogueContinuation =
    | 'initial'
    | 'resume'
    | 'bot'
    | 'finished'
    | null;

export interface PlayerState {
    health: number;
    cards: CardValue[];
    specials: number[];
}

export interface DeckState {
    usedCards: CardValue[];
    unusedCards: CardValue[];
}

export interface GameSave {
    round: number;
    isPlayersTurn: boolean;
    passCounter: number;
    player: PlayerState;
    botState: PlayerState;
    usedCards: CardValue[];
    unusedCards: CardValue[];
}

export interface GameState {
    round: number;
    passCounter: number;
    isPlayersTurn: boolean;
    player: PlayerState;
    bot: PlayerState;
    deck: DeckState;
    dialogue: string;
    dialogueId: number;
    dialogueContinuation: DialogueContinuation;
    isFinished: boolean;
    showSummary: boolean;
    ending: GameEnding;
}

export type SoundName =
    | '1.mp3'
    | '2.mp3'
    | '3.mp3'
    | '4.mp3'
    | '5.mp3'
    | '6.mp3'
    | '7.mp3'
    | '8.mp3';

export type SoundCounters = Record<SoundName, number>;

export const createEmptyPlayer = (): PlayerState => ({
    health: 1000,
    cards: [],
    specials: [],
});
