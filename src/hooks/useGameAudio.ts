import { useCallback, useEffect, useRef, useState } from 'react';
import { Howl, Howler, type HowlInstance } from 'howler';
import sound1 from '../assets/sounds/1.mp3';
import sound2 from '../assets/sounds/2.mp3';
import sound3 from '../assets/sounds/3.mp3';
import sound4 from '../assets/sounds/4.mp3';
import sound5 from '../assets/sounds/5.mp3';
import sound6 from '../assets/sounds/6.mp3';
import sound7 from '../assets/sounds/7.mp3';
import sound8 from '../assets/sounds/8.mp3';
import { chooseSound } from '../game/chooseSound';
import type { SoundCounters, SoundName } from '../game/types';

const RANDOM_SOUNDS: readonly SoundName[] = ['2.mp3', '8.mp3'];
const THINKING_SOUNDS: readonly SoundName[] = [
    '1.mp3',
    '3.mp3',
    '4.mp3',
    '5.mp3',
    '6.mp3',
    '7.mp3',
];

const SOUND_FILES: Record<SoundName, string> = {
    '1.mp3': sound1,
    '2.mp3': sound2,
    '3.mp3': sound3,
    '4.mp3': sound4,
    '5.mp3': sound5,
    '6.mp3': sound6,
    '7.mp3': sound7,
    '8.mp3': sound8,
};

function createSoundCounters(): SoundCounters {
    return {
        '1.mp3': 0,
        '2.mp3': 0,
        '3.mp3': 0,
        '4.mp3': 0,
        '5.mp3': 0,
        '6.mp3': 0,
        '7.mp3': 0,
        '8.mp3': 0,
    };
}

interface GameAudio {
    isBotMoving: boolean;
    handleActionButtonSound: () => void;
    resetBotMovement: () => void;
}


export function useGameAudio(): GameAudio {
    const [isBotMoving, setIsBotMoving] = useState(false);
    const soundCountersRef = useRef<SoundCounters>(createSoundCounters());
    const currentSoundRef = useRef<HowlInstance | null>(null);

    useEffect(() => {
        return () => {
            Howler.stop();
            currentSoundRef.current?.unload();
            currentSoundRef.current = null;
        };
    }, []);

    const playArraySound = useCallback((sounds: readonly SoundName[]) => {
        Howler.stop();
        currentSoundRef.current?.unload();

        const selectedSound = chooseSound(sounds, soundCountersRef.current);
        soundCountersRef.current[selectedSound] += 1;

        const sound = new Howl({
            src: [SOUND_FILES[selectedSound]],
            onend: () => setIsBotMoving(false),
        });

        currentSoundRef.current = sound;
        sound.play();
    }, []);

    const handleActionButtonSound = useCallback(() => {
        const randomNumber = Math.floor(Math.random() * 100) + 1;

        if (randomNumber % 6 === 0) {
            setIsBotMoving(true);
            playArraySound(RANDOM_SOUNDS);
            return;
        }

        if (randomNumber % 2 === 0) {
            setIsBotMoving(true);
            playArraySound(THINKING_SOUNDS);
        }
    }, [playArraySound]);

    const resetBotMovement = useCallback(() => {
        setIsBotMoving(false);
    }, []);

    return {
        isBotMoving,
        handleActionButtonSound,
        resetBotMovement,
    };
}
