import { useCallback, useRef, useState } from 'react';
import { drawRandomCard } from '../game/cards';
import { canTakeCard } from '../game/gameRules';

import {
    createBotMove,
    createInitialGameState,
    createNewGameState,
    finishGame,
    toGameSave,
} from '../game/gameState';

import { clearSave, saveGame } from '../game/storage';
import { GAME_LIMIT, type GameState } from '../game/types';
import { useGamePersistence } from './useGamePersistence';

interface GameController {
    game: GameState;
    isTyping: boolean;
    handleTakeCard: () => void;
    handlePass: () => void;
    handleRestart: () => void;
    completeDialogue: () => void;
}

export function useGameController(): GameController {

    const [game, setGame] = useState<GameState>(createInitialGameState);
    const [isTyping, setIsTyping] = useState(true);
    const gameRef = useRef(game);
    const isTypingRef = useRef(true);

    const updateGame = useCallback((nextGame: GameState) => {
        gameRef.current = nextGame;
        setGame(nextGame);
    }, []);

    const updateTyping = useCallback((typing: boolean) => {
        isTypingRef.current = typing;
        setIsTyping(typing);
    }, []);

    useGamePersistence(game);


    const runBotTurn = useCallback(
        (currentGame: GameState) => {
            const nextGame = createBotMove(currentGame);
            updateTyping(true);
            updateGame(nextGame);
        },
        [updateGame, updateTyping],
    );


    const completeDialogue = useCallback(() => {
        updateTyping(false);

        const currentGame = gameRef.current;

        switch (currentGame.dialogueContinuation) {
            case 'initial':
                if (!currentGame.isPlayersTurn) {
                    runBotTurn(currentGame);
                } else {
                    updateGame({ ...currentGame, dialogueContinuation: null });
                }
                break;
            case 'resume':
                if (currentGame.passCounter >= 2) {
                    updateGame(finishGame(currentGame));
                    updateTyping(true);
                } else if (!currentGame.isPlayersTurn) {
                    runBotTurn(currentGame);
                } else {
                    updateGame({ ...currentGame, dialogueContinuation: null });
                }
                break;
            case 'bot':
                if (currentGame.passCounter >= 2) {
                    updateGame(finishGame(currentGame));
                    updateTyping(true);
                } else {
                    updateGame({
                        ...currentGame,
                        isPlayersTurn: true,
                        dialogueContinuation: null,
                    });
                }
                break;
            case 'finished':
                clearSave();
                updateGame({ ...currentGame, dialogueContinuation: null });
                break;
            case null:
                break;
            default:
                break;
        }
    }, [runBotTurn, updateGame, updateTyping]);

    
    const handleTakeCard = useCallback(() => {
        const currentGame = gameRef.current;

        if (
            isTypingRef.current ||
            currentGame.isFinished ||
            !currentGame.isPlayersTurn ||
            currentGame.passCounter >= 2 ||
            !canTakeCard(currentGame.player.cards, GAME_LIMIT)
        ) {
            return;
        }

        const draw = drawRandomCard(currentGame.deck);
        const nextGame: GameState = {
            ...currentGame,
            player: {
                ...currentGame.player,
                cards: draw
                    ? [...currentGame.player.cards, draw.card]
                    : currentGame.player.cards,
            },
            deck: draw ? draw.deck : currentGame.deck,
            passCounter: 0,
            isPlayersTurn: false,
            ending: null,
        };

        saveGame(toGameSave(nextGame));
        runBotTurn(nextGame);
    }, [runBotTurn]);

    const handlePass = useCallback(() => {
        const currentGame = gameRef.current;

        if (
            isTypingRef.current ||
            currentGame.isFinished ||
            !currentGame.isPlayersTurn ||
            currentGame.passCounter >= 2
        ) {
            return;
        }

        const nextGame: GameState = {
            ...currentGame,
            passCounter: currentGame.passCounter + 1,
            isPlayersTurn: false,
            ending: null,
        };

        saveGame(toGameSave(nextGame));

        if (nextGame.passCounter >= 2) {
            updateTyping(true);
            updateGame(finishGame(nextGame));
            return;
        }

        runBotTurn(nextGame);
    }, [runBotTurn, updateGame, updateTyping]);

    const handleRestart = useCallback(() => {
        if (isTypingRef.current || !gameRef.current.isFinished) {
            return;
        }

        clearSave();
        updateGame(
            createNewGameState(
                'Играем на квартиру',
                gameRef.current.dialogueId + 1,
            ),
        );
        updateTyping(true);
    }, [updateGame, updateTyping]);

    return {
        game,
        isTyping,
        handleTakeCard,
        handlePass,
        handleRestart,
        completeDialogue,
    };
}
