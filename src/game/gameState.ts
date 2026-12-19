import { decideBotMove } from './bot.ts';
import { createDeck, drawRandomCard, getCardsTotal } from './cards.ts';
import { decideWinner } from './gameRules.ts';
import { loadGame } from './storage.ts';
import {
    createEmptyPlayer,
    GAME_LIMIT,
    type GameSave,
    type GameState,
} from './types.ts';

export function createNewGameState(
    intro: string,
    dialogueId = 1,
): GameState {
    let deck = createDeck();
    const playerDraw = drawRandomCard(deck);

    if (playerDraw) {
        deck = playerDraw.deck;
    }

    const botDraw = drawRandomCard(deck);

    if (botDraw) {
        deck = botDraw.deck;
    }

    const player = createEmptyPlayer();
    const bot = createEmptyPlayer();

    if (playerDraw) {
        player.cards = [playerDraw.card];
    }

    if (botDraw) {
        bot.cards = [botDraw.card];
    }

    return {
        round: 1,
        passCounter: 0,
        isPlayersTurn: Math.floor(Math.random() * 10) + 1 > 5,
        player,
        bot,
        deck,
        dialogue: intro,
        dialogueId,
        dialogueContinuation: 'initial',
        isFinished: false,
        showSummary: true,
        ending: null,
    };
}

function createRestoredGameState(save: GameSave): GameState {
    return {
        round: save.round,
        passCounter: save.passCounter,
        isPlayersTurn: save.isPlayersTurn,
        player: save.player,
        bot: save.botState,
        deck: {
            usedCards: save.usedCards,
            unusedCards: save.unusedCards,
        },
        dialogue: '1000 лет спустя...',
        dialogueId: 1,
        dialogueContinuation: 'resume',
        isFinished: false,
        showSummary: true,
        ending: null,
    };
}

export function createInitialGameState(): GameState {
    const savedGame = loadGame();

    return savedGame
        ? createRestoredGameState(savedGame)
        : createNewGameState('Ну привет');
}

export function toGameSave(game: GameState): GameSave {
    return {
        round: game.round,
        isPlayersTurn: game.isPlayersTurn,
        passCounter: game.passCounter,
        player: game.player,
        botState: game.bot,
        usedCards: game.deck.usedCards,
        unusedCards: game.deck.unusedCards,
    };
}

export function finishGame(game: GameState): GameState {
    const playerTotal = getCardsTotal(game.player.cards);
    const botTotal = getCardsTotal(game.bot.cards);
    const winner = decideWinner(playerTotal, botTotal, GAME_LIMIT);

    let dialogue: string;
    let ending: GameState['ending'];

    if (winner === 'draw') {
        dialogue = 'Ничья!';
        ending = 'stare';
    } else if (winner === 'bot') {
        dialogue = 'Кирилл победил!';
        ending = 'stare';
    } else {
        dialogue = `Ты победил! (У Кирилла ${botTotal})`;
        ending = 'goomba';
    }

    return {
        ...game,
        isPlayersTurn: false,
        isFinished: true,
        showSummary: true,
        ending,
        dialogue,
        dialogueId: game.dialogueId + 1,
        dialogueContinuation: 'finished',
    };
}

export function createBotMove(game: GameState): GameState {
    const move = decideBotMove(
        game.bot.cards,
        game.deck.unusedCards,
        GAME_LIMIT,
    );

    let nextGame = game;
    let dialogue: string;

    if (move === 1) {
        let botCards = game.bot.cards;
        let deck = game.deck;
        const draw = drawRandomCard(deck);

        if (draw) {
            botCards = [...botCards, draw.card];
            deck = draw.deck;
        }

        nextGame = {
            ...game,
            bot: {
                ...game.bot,
                cards: botCards,
            },
            deck,
            passCounter: 0,
        };
        dialogue = 'Кирилл взял карту';
    } else {
        nextGame = {
            ...game,
            passCounter: game.passCounter + 1,
        };
        dialogue = 'Кирилл пасует';
    }

    return {
        ...nextGame,
        isPlayersTurn: false,
        ending: null,
        dialogue,
        dialogueId: game.dialogueId + 1,
        dialogueContinuation: 'bot',
    };
}
