import type { CardValue } from '../game/types';

interface PlayerSidebarProps {
    cards: readonly CardValue[];
    total: number;
    showCounter: boolean;
}

export default function PlayerSidebar({
    cards,
    total,
    showCounter,
}: PlayerSidebarProps) {
    const isOverLimit = total > 21;

    return (
        <aside className="sidebar">
            <header className="sidebar__header">YOUR CARDS</header>
            <div className="sidebar__inner">
                <div className="cards-grid" id="playerCards">
                    {cards.map((card, index) => (
                        <div
                            className={`play-card ${
                                index === 0 ? 'play-card--anonymous' : ''
                            }`}
                            key={`${card}-${index}`}
                        >
                            {card}
                        </div>
                    ))}
                </div>
            </div>
            <footer className="sidebar__footer">
                <div
                    className={`cards-counter ${isOverLimit ? 'red' : ''} ${
                        showCounter ? '' : 'hide'
                    }`}
                >
                    {total} / 21
                </div>
            </footer>
        </aside>
    );
}
