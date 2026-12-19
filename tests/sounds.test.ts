import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { chooseSound } from '../src/game/chooseSound.ts';
import type { SoundCounters, SoundName } from '../src/game/types.ts';

function createCounters(sounds: readonly SoundName[]): SoundCounters {
    const counters: SoundCounters = {
        '1.mp3': 0,
        '2.mp3': 0,
        '3.mp3': 0,
        '4.mp3': 0,
        '5.mp3': 0,
        '6.mp3': 0,
        '7.mp3': 0,
        '8.mp3': 0,
    };

    for (const sound of sounds) {
        counters[sound] = 0;
    }

    return counters;
}

test('chooses a sound with the lowest play count', () => {
    const sounds: SoundName[] = ['1.mp3', '2.mp3', '3.mp3'];
    const counters = createCounters(sounds);
    counters['1.mp3'] = 5;
    counters['2.mp3'] = 2;
    counters['3.mp3'] = 4;

    assert.equal(chooseSound(sounds, counters), '2.mp3');
});

test('chooses only sounds with the lowest play count', () => {
    const sounds: SoundName[] = ['1.mp3', '2.mp3', '3.mp3'];
    const counters = createCounters(sounds);
    counters['1.mp3'] = 5;
    counters['2.mp3'] = 2;
    counters['3.mp3'] = 2;

    assert.ok(['2.mp3', '3.mp3'].includes(chooseSound(sounds, counters)));
});

test('all random sounds are played equally after repeated selections', () => {
    const sounds: SoundName[] = ['2.mp3', '8.mp3'];
    const counters = createCounters(sounds);

    for (let index = 0; index < 100; index += 1) {
        const selectedSound = chooseSound(sounds, counters);
        counters[selectedSound] += 1;
    }

    assert.equal(counters['2.mp3'], 50);
    assert.equal(counters['8.mp3'], 50);
});

test('all thinking sounds are played equally after repeated selections', () => {
    const sounds: SoundName[] = [
        '1.mp3',
        '3.mp3',
        '4.mp3',
        '5.mp3',
        '6.mp3',
        '7.mp3',
    ];
    const counters = createCounters(sounds);

    for (let index = 0; index < 600; index += 1) {
        const selectedSound = chooseSound(sounds, counters);
        counters[selectedSound] += 1;
    }

    for (const sound of sounds) {
        assert.equal(counters[sound], 100);
    }
});

test('sound play counts never differ by more than one', () => {
    const sounds: SoundName[] = [
        '1.mp3',
        '3.mp3',
        '4.mp3',
        '5.mp3',
        '6.mp3',
        '7.mp3',
    ];
    const counters = createCounters(sounds);

    for (let index = 0; index < 101; index += 1) {
        const selectedSound = chooseSound(sounds, counters);
        counters[selectedSound] += 1;
    }

    const playCounts = sounds.map((sound) => counters[sound]);
    const highestCount = Math.max(...playCounts);
    const lowestCount = Math.min(...playCounts);

    assert.ok(highestCount - lowestCount <= 1);
});

test('only sounds from the provided array are selected', () => {
    const sounds: SoundName[] = ['2.mp3', '8.mp3'];
    const counters = createCounters(sounds);

    for (let index = 0; index < 100; index += 1) {
        assert.ok(sounds.includes(chooseSound(sounds, counters)));
    }
});
