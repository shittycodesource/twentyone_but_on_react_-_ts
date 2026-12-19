import { useCallback } from 'react';
import ActionPanel from './components/ActionPanel';
import GameScene from './components/GameScene';
import PlayerSidebar from './components/PlayerSidebar';
import { getCardsTotal } from './game/cards';
import { canTakeCard } from './game/gameRules';
import { GAME_LIMIT } from './game/types';
import { useGameAudio } from './hooks/useGameAudio';
import { useGameController } from './hooks/useGameController';

export default function App() {
    const {
        game,
        isTyping,
        handleTakeCard,
        handlePass,
        handleRestart: restartGame,
        completeDialogue,
    } = useGameController();
    const {
        isBotMoving,
        handleActionButtonSound,
        resetBotMovement,
    } = useGameAudio();

    const canRestart = game.isFinished && !isTyping;

    const handleRestart = useCallback(() => {
        if (!canRestart) {
            return;
        }

        resetBotMovement();
        restartGame();
    }, [canRestart, resetBotMovement, restartGame]);

    const totalPlayerCards = getCardsTotal(game.player.cards);
    const showActions =
        game.isPlayersTurn &&
        !isTyping &&
        !game.isFinished &&
        game.passCounter < 2;

    return (
        <div className="game" id="app">
            <PlayerSidebar
                cards={game.player.cards}
                total={totalPlayerCards}
                showCounter={game.showSummary}
            />

            <main className="main">
                <header className="main__header">TWENTY ONE</header>
                <div className="round-counter hide">ROUND: {game.round}</div>

                <GameScene
                    botCards={game.bot.cards}
                    isBotMoving={isBotMoving}
                    isHelperVisible={game.showSummary}
                    ending={game.ending}
                />

                <ActionPanel
                    dialogue={game.dialogue}
                    dialogueId={game.dialogueId}
                    canTakeCard={
                        showActions && canTakeCard(game.player.cards, GAME_LIMIT)
                    }
                    showActions={showActions}
                    canRestart={canRestart}
                    onTakeCard={handleTakeCard}
                    onPass={handlePass}
                    onRestart={handleRestart}
                    onDialogueComplete={completeDialogue}
                    onButtonClick={handleActionButtonSound}
                />
            </main>

            <aside className="sidebar">
                <div className="sidebar__inner">
                    <div className="cards-grid" />
                </div>
                <footer className="sidebar__footer" />
            </aside>
        </div>
    );
}
