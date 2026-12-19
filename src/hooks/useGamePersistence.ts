import { useEffect } from 'react';
import { toGameSave } from '../game/gameState';
import { saveGame } from '../game/storage';
import type { GameState } from '../game/types';

export function useGamePersistence(game: GameState): void {
    useEffect(() => {
        if (game.isFinished || game.dialogueContinuation === 'bot') {
            return;
        }

        saveGame(toGameSave(game));
    }, [game]);
}
