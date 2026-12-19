import DialogueText from './DialogueText';

interface ActionPanelProps {
    dialogue: string;
    dialogueId: number;
    showActions: boolean;
    canTakeCard: boolean;
    canRestart: boolean;
    onTakeCard: () => void;
    onPass: () => void;
    onRestart: () => void;
    onDialogueComplete: () => void;
    onButtonClick: () => void;
}

export default function ActionPanel({
    dialogue,
    dialogueId,
    showActions,
    canTakeCard,
    canRestart,
    onTakeCard,
    onPass,
    onRestart,
    onDialogueComplete,
    onButtonClick,
}: ActionPanelProps) {
    return (
        <div className="action-box">
            <DialogueText
                key={dialogueId}
                text={dialogue}
                onComplete={onDialogueComplete}
            />
            <footer
                className={`action-box__footer ${showActions ? '' : 'hide'}`}
                id="buttons"
                onClickCapture={onButtonClick}
            >
                <button
                    type="button"
                    className="btn"
                    onClick={onTakeCard}
                    disabled={!canTakeCard}
                >
                    TAKE CARD
                </button>
                <button
                    type="button"
                    className="btn"
                    onClick={onPass}
                    disabled={!showActions}
                >
                    PASS
                </button>
            </footer>
            <div className="restart-container">
                <button
                    type="button"
                    className={`btn ${canRestart ? '' : 'hide'}`}
                    id="restart"
                    onClick={() => {
                        onButtonClick();
                        onRestart();
                    }}
                    disabled={!canRestart}
                >
                    RESTART
                </button>
            </div>
        </div>
    );
}
