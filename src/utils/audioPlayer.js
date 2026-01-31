import * as Tone from 'tone';

let synth = null;
let isInitialized = false;

// Defer synth initialization
function getSynth() {
    if (!synth) {
        synth = new Tone.PolySynth(Tone.Synth).toDestination();
        synth.set({
            oscillator: {
                type: 'triangle'
            },
            envelope: {
                attack: 0.02,
                decay: 0.1,
                sustain: 0.3,
                release: 0.8
            }
        });
    }
    return synth;
}

// Initialize the audio context and synth
export async function initAudio() {
    if (isInitialized) return true;

    try {
        await Tone.start();

        // Initialize synth
        const s = getSynth();

        // Add some reverb for a nicer sound
        const reverb = new Tone.Reverb({
            decay: 1.5,
            wet: 0.3
        }).toDestination();

        s.connect(reverb);

        isInitialized = true;
        return true;
    } catch (error) {
        console.error('Failed to initialize audio:', error);
        return false;
    }
}

// Play a single chord
export async function playChord(notes, duration = '8n') {
    if (!notes || notes.length === 0) return;

    try {
        await initAudio();
        const s = getSynth();
        s.triggerAttackRelease(notes, duration);
    } catch (error) {
        console.error('Error playing chord:', error);
    }
}

// Play a progression with timing
export async function playProgression(progression, options = {}) {
    const {
        tempo = 80,
        duration = '2n',
        onChordPlay = null,
        loop = false,
        stopSignal = { current: false }
    } = options;

    if (!synth || !isInitialized) {
        const initialized = await initAudio();
        if (!initialized) {
            console.warn('Could not initialize audio');
            return;
        }
    }

    Tone.Transport.bpm.value = tempo;

    const chordDuration = Tone.Time(duration).toSeconds();

    const playOnce = async () => {
        for (let i = 0; i < progression.length; i++) {
            if (stopSignal.current) break;

            const chord = progression[i];

            if (onChordPlay) {
                onChordPlay(i);
            }

            synth.triggerAttackRelease(chord.notes, duration);

            // Wait for the chord duration
            await new Promise(resolve => setTimeout(resolve, chordDuration * 1000));
        }
    };

    do {
        await playOnce();
    } while (loop && !stopSignal.current);

    if (onChordPlay) {
        onChordPlay(-1); // Signal end
    }
}

// Stop all sounds
export function stopPlayback() {
    if (synth) {
        synth.releaseAll();
    }
    Tone.Transport.stop();
    Tone.Transport.cancel();
}

// Check if audio context is running
export function isAudioReady() {
    return Tone.context.state === 'running';
}

// Get audio context state
export function getAudioState() {
    return Tone.context.state;
}
