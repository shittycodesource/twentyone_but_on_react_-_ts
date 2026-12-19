import { useEffect, useState } from 'react';

interface DialogueTextProps {
    text: string;
    onComplete: () => void;
}

export default function DialogueText({ text, onComplete }: DialogueTextProps) {
    const [visibleText, setVisibleText] = useState('');

    useEffect(() => {
        let currentIndex = 0;

        if (text.length === 0) {
            const timeoutId = window.setTimeout(onComplete, 0);
            return () => window.clearTimeout(timeoutId);
        }

        const timerId = window.setInterval(() => {
            currentIndex += 1;
            setVisibleText(text.slice(0, currentIndex));

            if (currentIndex >= text.length) {
                window.clearInterval(timerId);
                onComplete();
            }
        }, 50);

        return () => window.clearInterval(timerId);
    }, [onComplete, text]);

    return <div className="action-box__main">{visibleText}</div>;
}
