// Centralized audio context management to prevent initialization warnings
import * as Tone from 'tone';

let isInitialized = false;

export async function initializeAudio() {
    if (isInitialized) return;

    try {
        await Tone.start();
        isInitialized = true;
        console.log('Audio context initialized');
    } catch (error) {
        console.error('Failed to initialize audio context:', error);
    }
}

export function ensureAudioContext() {
    if (Tone.context.state !== 'running') {
        return Tone.start();
    }
    return Promise.resolve();
}

// Defer Tone.js initialization until user interaction
export function deferredToneInit() {
    // Don't initialize Tone.js automatically
    // Wait for user interaction
    return {
        start: initializeAudio,
        ensure: ensureAudioContext
    };
}
