declare module 'howler' {
    export interface HowlOptions {
        src: string[];
        onend?: () => void;
    }

    export interface HowlInstance {
        play(): number;
        unload(): HowlInstance;
    }

    export const Howl: {
        new (options: HowlOptions): HowlInstance;
    };

    export const Howler: {
        stop(): void;
    };
}
