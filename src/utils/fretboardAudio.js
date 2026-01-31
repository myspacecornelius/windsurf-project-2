import * as Tone from 'tone';

let synths = {};
let isInitialized = false;

// Different guitar timbres
const TIMBRES = {
    electric: {
        oscillator: { type: 'sawtooth' },
        envelope: { attack: 0.005, decay: 0.3, sustain: 0.2, release: 1.5 },
        filterEnvelope: { attack: 0.001, decay: 0.3, sustain: 0.5, release: 1, baseFrequency: 300, octaves: 3 },
    },
    acoustic: {
        oscillator: { type: 'triangle' },
        envelope: { attack: 0.02, decay: 0.4, sustain: 0.1, release: 1.2 },
    },
    nylon: {
        oscillator: { type: 'sine' },
        envelope: { attack: 0.05, decay: 0.5, sustain: 0.15, release: 1.8 },
    },
    clean: {
        oscillator: { type: 'square' },
        envelope: { attack: 0.01, decay: 0.2, sustain: 0.3, release: 1.0 },
    },
};

// Initialize audio context
export async function initFretboardAudio() {
    if (isInitialized) return true;

    try {
        await Tone.start();

        // Create synths for each timbre
        Object.keys(TIMBRES).forEach(timbre => {
            const config = TIMBRES[timbre];

            if (timbre === 'electric') {
                // Use MonoSynth for electric (has filter envelope)
                synths[timbre] = new Tone.PolySynth(Tone.MonoSynth, {
                    oscillator: config.oscillator,
                    envelope: config.envelope,
                    filterEnvelope: config.filterEnvelope,
                }).toDestination();
            } else {
                // Use regular Synth for others
                synths[timbre] = new Tone.PolySynth(Tone.Synth, {
                    oscillator: config.oscillator,
                    envelope: config.envelope,
                }).toDestination();
            }

            synths[timbre].volume.value = -6; // Reduce volume slightly
        });

        // Add reverb for more realistic sound
        const reverb = new Tone.Reverb({ decay: 2, wet: 0.2 }).toDestination();
        Object.values(synths).forEach(synth => synth.connect(reverb));

        isInitialized = true;
        return true;
    } catch (error) {
        console.error('Failed to initialize fretboard audio:', error);
        return false;
    }
}

// Convert MIDI note number to frequency
function midiToFrequency(midiNote) {
    return Tone.Frequency(midiNote, 'midi').toFrequency();
}

// Convert MIDI note to note name with octave
function midiToNoteName(midiNote) {
    const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const octave = Math.floor(midiNote / 12) - 1;
    const noteName = noteNames[midiNote % 12];
    return `${noteName}${octave}`;
}

// Play a single note
export async function playNote(midiNote, timbre = 'acoustic', duration = '4n') {
    if (!isInitialized) {
        await initFretboardAudio();
    }

    const synth = synths[timbre] || synths.acoustic;
    const noteName = midiToNoteName(midiNote);

    synth.triggerAttackRelease(noteName, duration);
}

// Play multiple notes (chord)
export async function playChord(midiNotes, timbre = 'acoustic', duration = '2n') {
    if (!isInitialized) {
        await initFretboardAudio();
    }

    const synth = synths[timbre] || synths.acoustic;
    const noteNames = midiNotes.map(midiToNoteName);

    synth.triggerAttackRelease(noteNames, duration);
}

// Play a scale ascending
export async function playScale(midiNotes, timbre = 'acoustic', tempo = 120) {
    if (!isInitialized) {
        await initFretboardAudio();
    }

    const synth = synths[timbre] || synths.acoustic;
    const interval = 60 / tempo; // seconds per beat

    for (let i = 0; i < midiNotes.length; i++) {
        const noteName = midiToNoteName(midiNotes[i]);
        setTimeout(() => {
            synth.triggerAttackRelease(noteName, '8n');
        }, i * interval * 500);
    }
}

// Play arpeggio
export async function playArpeggio(midiNotes, timbre = 'acoustic', tempo = 120, pattern = 'up') {
    if (!isInitialized) {
        await initFretboardAudio();
    }

    let notes = [...midiNotes];

    switch (pattern) {
        case 'down':
            notes = notes.reverse();
            break;
        case 'updown':
            notes = [...notes, ...notes.slice(1, -1).reverse()];
            break;
        case 'random':
            notes = notes.sort(() => Math.random() - 0.5);
            break;
        default: // 'up'
            break;
    }

    await playScale(notes, timbre, tempo);
}

// Stop all sounds
export function stopAllNotes() {
    Object.values(synths).forEach(synth => {
        if (synth && synth.releaseAll) {
            synth.releaseAll();
        }
    });
}

// Get available timbres
export function getAvailableTimbres() {
    return Object.keys(TIMBRES).map(key => ({
        key,
        name: key.charAt(0).toUpperCase() + key.slice(1),
    }));
}

// Check if audio is ready
export function isAudioReady() {
    return isInitialized && Tone.context.state === 'running';
}
