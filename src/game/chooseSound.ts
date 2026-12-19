import type { SoundCounters, SoundName } from './types.ts';

export function chooseSound(
    sounds: readonly SoundName[],
    counters: SoundCounters,
    random: () => number = Math.random,
): SoundName {
    const leastPlayed = Math.min(...sounds.map((sound) => counters[sound]));
    const candidates = sounds.filter((sound) => counters[sound] === leastPlayed);
    const randomIndex = Math.floor(random() * candidates.length);
    const selectedSound = candidates[randomIndex];

    if (selectedSound === undefined) {
        throw new Error('Cannot choose a sound from an empty collection');
    }

    return selectedSound;
}
