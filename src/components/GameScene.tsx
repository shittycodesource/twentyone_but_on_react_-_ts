import cardsDecoration from '../assets/cards.png';
import goombaVideo from '../assets/goomba.mp4';
import type { CardValue, GameEnding } from '../game/types';

interface GameSceneProps {
    botCards: readonly CardValue[];
    isBotMoving: boolean;
    isHelperVisible: boolean;
    ending: GameEnding;
}

export default function GameScene({
    botCards,
    isBotMoving,
    isHelperVisible,
    ending,
}: GameSceneProps) {
    const visibleBotTotal = botCards.slice(1).reduce((total, card) => total + card, 0);

    return (
        <div className="scene">
            <div className={`scene__opponent ${isBotMoving ? 'moving' : ''}`} />

            {ending === 'stare' && (
                <div
                    className="scene__opponent scene__opponent--stare scene__opponent--end"
                />
            )}

            {ending === 'goomba' && (
                <video
                    className="scene__opponent scene__opponent--end"
                    autoPlay
                    loop
                    muted={false}
                    playsInline
                >
                    <source src={goombaVideo} type="video/mp4" />
                </video>
            )}

            <div className="scene__table" />

            <div className="scene__ui">
                <img
                    className="scene__cards-decoration"
                    src={cardsDecoration}
                    alt="cards"
                />
                <div className="scene__cards">
                    <div className="scene__exposed">
                        {botCards.map((card, index) => (
                            <div
                                className={`exposed-card ${
                                    index === 0 ? 'exposed-card--anonymous' : ''
                                }`}
                                key={`${card}-${index}`}
                            >
                                {index === 0 ? '?' : card}
                            </div>
                        ))}
                    </div>
                    <div className={`scene__helper ${isHelperVisible ? '' : 'hide'}`}>
                        {botCards.length > 0 ? `? + ${visibleBotTotal} / 21` : ''}
                    </div>
                </div>
            </div>
        </div>
    );
}
