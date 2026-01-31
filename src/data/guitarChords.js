// Standard guitar tuning: E A D G B E (low to high)
// Fret positions for common chords
// Format: [E, A, D, G, B, e] where -1 = muted, 0 = open

export const guitarChords = {
    // Major chords
    'C': {
        basic: [-1, 3, 2, 0, 1, 0],
        barre: [8, 10, 10, 9, 8, 8],
    },
    'C#': {
        basic: [-1, 4, 3, 1, 2, 1],
        barre: [9, 11, 11, 10, 9, 9],
    },
    'Db': {
        basic: [-1, 4, 3, 1, 2, 1],
        barre: [9, 11, 11, 10, 9, 9],
    },
    'D': {
        basic: [-1, -1, 0, 2, 3, 2],
        barre: [10, 12, 12, 11, 10, 10],
    },
    'D#': {
        basic: [-1, 6, 5, 3, 4, 3],
        barre: [11, 13, 13, 12, 11, 11],
    },
    'Eb': {
        basic: [-1, 6, 5, 3, 4, 3],
        barre: [11, 13, 13, 12, 11, 11],
    },
    'E': {
        basic: [0, 2, 2, 1, 0, 0],
        barre: [0, 2, 2, 1, 0, 0],
    },
    'F': {
        basic: [1, 3, 3, 2, 1, 1],
        barre: [1, 3, 3, 2, 1, 1],
    },
    'F#': {
        basic: [2, 4, 4, 3, 2, 2],
        barre: [2, 4, 4, 3, 2, 2],
    },
    'Gb': {
        basic: [2, 4, 4, 3, 2, 2],
        barre: [2, 4, 4, 3, 2, 2],
    },
    'G': {
        basic: [3, 2, 0, 0, 0, 3],
        barre: [3, 5, 5, 4, 3, 3],
    },
    'G#': {
        basic: [4, 6, 6, 5, 4, 4],
        barre: [4, 6, 6, 5, 4, 4],
    },
    'Ab': {
        basic: [4, 6, 6, 5, 4, 4],
        barre: [4, 6, 6, 5, 4, 4],
    },
    'A': {
        basic: [-1, 0, 2, 2, 2, 0],
        barre: [5, 7, 7, 6, 5, 5],
    },
    'A#': {
        basic: [-1, 1, 3, 3, 3, 1],
        barre: [6, 8, 8, 7, 6, 6],
    },
    'Bb': {
        basic: [-1, 1, 3, 3, 3, 1],
        barre: [6, 8, 8, 7, 6, 6],
    },
    'B': {
        basic: [-1, 2, 4, 4, 4, 2],
        barre: [7, 9, 9, 8, 7, 7],
    },

    // Minor chords
    'Cm': {
        basic: [-1, 3, 5, 5, 4, 3],
        barre: [8, 10, 10, 8, 8, 8],
    },
    'C#m': {
        basic: [-1, 4, 6, 6, 5, 4],
        barre: [9, 11, 11, 9, 9, 9],
    },
    'Dbm': {
        basic: [-1, 4, 6, 6, 5, 4],
        barre: [9, 11, 11, 9, 9, 9],
    },
    'Dm': {
        basic: [-1, -1, 0, 2, 3, 1],
        barre: [10, 12, 12, 10, 10, 10],
    },
    'D#m': {
        basic: [-1, 6, 8, 8, 7, 6],
        barre: [11, 13, 13, 11, 11, 11],
    },
    'Ebm': {
        basic: [-1, 6, 8, 8, 7, 6],
        barre: [11, 13, 13, 11, 11, 11],
    },
    'Em': {
        basic: [0, 2, 2, 0, 0, 0],
        barre: [0, 2, 2, 0, 0, 0],
    },
    'Fm': {
        basic: [1, 3, 3, 1, 1, 1],
        barre: [1, 3, 3, 1, 1, 1],
    },
    'F#m': {
        basic: [2, 4, 4, 2, 2, 2],
        barre: [2, 4, 4, 2, 2, 2],
    },
    'Gbm': {
        basic: [2, 4, 4, 2, 2, 2],
        barre: [2, 4, 4, 2, 2, 2],
    },
    'Gm': {
        basic: [3, 5, 5, 3, 3, 3],
        barre: [3, 5, 5, 3, 3, 3],
    },
    'G#m': {
        basic: [4, 6, 6, 4, 4, 4],
        barre: [4, 6, 6, 4, 4, 4],
    },
    'Abm': {
        basic: [4, 6, 6, 4, 4, 4],
        barre: [4, 6, 6, 4, 4, 4],
    },
    'Am': {
        basic: [-1, 0, 2, 2, 1, 0],
        barre: [5, 7, 7, 5, 5, 5],
    },
    'A#m': {
        basic: [-1, 1, 3, 3, 2, 1],
        barre: [6, 8, 8, 6, 6, 6],
    },
    'Bbm': {
        basic: [-1, 1, 3, 3, 2, 1],
        barre: [6, 8, 8, 6, 6, 6],
    },
    'Bm': {
        basic: [-1, 2, 4, 4, 3, 2],
        barre: [7, 9, 9, 7, 7, 7],
    },

    // Diminished chords
    'Cdim': { basic: [-1, 3, 4, 2, 4, 2], barre: [-1, 3, 4, 2, 4, 2] },
    'C#dim': { basic: [-1, 4, 5, 3, 5, 3], barre: [-1, 4, 5, 3, 5, 3] },
    'Dbdim': { basic: [-1, 4, 5, 3, 5, 3], barre: [-1, 4, 5, 3, 5, 3] },
    'Ddim': { basic: [-1, -1, 0, 1, 3, 1], barre: [-1, 5, 6, 4, 6, 4] },
    'D#dim': { basic: [-1, 6, 7, 5, 7, 5], barre: [-1, 6, 7, 5, 7, 5] },
    'Ebdim': { basic: [-1, 6, 7, 5, 7, 5], barre: [-1, 6, 7, 5, 7, 5] },
    'Edim': { basic: [0, 1, 2, 0, 2, 0], barre: [0, 1, 2, 0, 2, 0] },
    'Fdim': { basic: [1, 2, 3, 1, 3, 1], barre: [1, 2, 3, 1, 3, 1] },
    'F#dim': { basic: [2, 3, 4, 2, 4, 2], barre: [2, 3, 4, 2, 4, 2] },
    'Gbdim': { basic: [2, 3, 4, 2, 4, 2], barre: [2, 3, 4, 2, 4, 2] },
    'Gdim': { basic: [3, 4, 5, 3, 5, 3], barre: [3, 4, 5, 3, 5, 3] },
    'G#dim': { basic: [4, 5, 6, 4, 6, 4], barre: [4, 5, 6, 4, 6, 4] },
    'Abdim': { basic: [4, 5, 6, 4, 6, 4], barre: [4, 5, 6, 4, 6, 4] },
    'Adim': { basic: [-1, 0, 1, 2, 1, 2], barre: [5, 6, 7, 5, 7, 5] },
    'A#dim': { basic: [-1, 1, 2, 3, 2, 3], barre: [6, 7, 8, 6, 8, 6] },
    'Bbdim': { basic: [-1, 1, 2, 3, 2, 3], barre: [6, 7, 8, 6, 8, 6] },
    'Bdim': { basic: [-1, 2, 3, 4, 3, 4], barre: [7, 8, 9, 7, 9, 7] },

    // 7th chords - Major 7
    'Cmaj7': { basic: [-1, 3, 2, 0, 0, 0], barre: [8, 10, 9, 9, 8, -1] },
    'C#maj7': { basic: [-1, 4, 3, 1, 1, 1], barre: [9, 11, 10, 10, 9, -1] },
    'Dbmaj7': { basic: [-1, 4, 3, 1, 1, 1], barre: [9, 11, 10, 10, 9, -1] },
    'Dmaj7': { basic: [-1, -1, 0, 2, 2, 2], barre: [10, 12, 11, 11, 10, -1] },
    'D#maj7': { basic: [-1, 6, 5, 3, 3, 3], barre: [11, 13, 12, 12, 11, -1] },
    'Ebmaj7': { basic: [-1, 6, 5, 3, 3, 3], barre: [11, 13, 12, 12, 11, -1] },
    'Emaj7': { basic: [0, 2, 1, 1, 0, 0], barre: [0, 2, 1, 1, 0, 0] },
    'Fmaj7': { basic: [1, -1, 2, 2, 1, 0], barre: [1, 3, 2, 2, 1, -1] },
    'F#maj7': { basic: [2, -1, 3, 3, 2, 1], barre: [2, 4, 3, 3, 2, -1] },
    'Gbmaj7': { basic: [2, -1, 3, 3, 2, 1], barre: [2, 4, 3, 3, 2, -1] },
    'Gmaj7': { basic: [3, 2, 0, 0, 0, 2], barre: [3, 5, 4, 4, 3, -1] },
    'G#maj7': { basic: [4, 6, 5, 5, 4, -1], barre: [4, 6, 5, 5, 4, -1] },
    'Abmaj7': { basic: [4, 6, 5, 5, 4, -1], barre: [4, 6, 5, 5, 4, -1] },
    'Amaj7': { basic: [-1, 0, 2, 1, 2, 0], barre: [5, 7, 6, 6, 5, -1] },
    'A#maj7': { basic: [-1, 1, 3, 2, 3, 1], barre: [6, 8, 7, 7, 6, -1] },
    'Bbmaj7': { basic: [-1, 1, 3, 2, 3, 1], barre: [6, 8, 7, 7, 6, -1] },
    'Bmaj7': { basic: [-1, 2, 4, 3, 4, 2], barre: [7, 9, 8, 8, 7, -1] },

    // 7th chords - Minor 7
    'Cm7': { basic: [-1, 3, 5, 3, 4, 3], barre: [8, 10, 8, 8, 8, 8] },
    'C#m7': { basic: [-1, 4, 6, 4, 5, 4], barre: [9, 11, 9, 9, 9, 9] },
    'Dbm7': { basic: [-1, 4, 6, 4, 5, 4], barre: [9, 11, 9, 9, 9, 9] },
    'Dm7': { basic: [-1, -1, 0, 2, 1, 1], barre: [10, 12, 10, 10, 10, 10] },
    'D#m7': { basic: [-1, 6, 8, 6, 7, 6], barre: [11, 13, 11, 11, 11, 11] },
    'Ebm7': { basic: [-1, 6, 8, 6, 7, 6], barre: [11, 13, 11, 11, 11, 11] },
    'Em7': { basic: [0, 2, 0, 0, 0, 0], barre: [0, 2, 0, 0, 0, 0] },
    'Fm7': { basic: [1, 3, 1, 1, 1, 1], barre: [1, 3, 1, 1, 1, 1] },
    'F#m7': { basic: [2, 4, 2, 2, 2, 2], barre: [2, 4, 2, 2, 2, 2] },
    'Gbm7': { basic: [2, 4, 2, 2, 2, 2], barre: [2, 4, 2, 2, 2, 2] },
    'Gm7': { basic: [3, 5, 3, 3, 3, 3], barre: [3, 5, 3, 3, 3, 3] },
    'G#m7': { basic: [4, 6, 4, 4, 4, 4], barre: [4, 6, 4, 4, 4, 4] },
    'Abm7': { basic: [4, 6, 4, 4, 4, 4], barre: [4, 6, 4, 4, 4, 4] },
    'Am7': { basic: [-1, 0, 2, 0, 1, 0], barre: [5, 7, 5, 5, 5, 5] },
    'A#m7': { basic: [-1, 1, 3, 1, 2, 1], barre: [6, 8, 6, 6, 6, 6] },
    'Bbm7': { basic: [-1, 1, 3, 1, 2, 1], barre: [6, 8, 6, 6, 6, 6] },
    'Bm7': { basic: [-1, 2, 4, 2, 3, 2], barre: [7, 9, 7, 7, 7, 7] },

    // Dominant 7th chords
    'C7': { basic: [-1, 3, 2, 3, 1, 0], barre: [8, 10, 8, 9, 8, 8] },
    'C#7': { basic: [-1, 4, 3, 4, 2, 1], barre: [9, 11, 9, 10, 9, 9] },
    'Db7': { basic: [-1, 4, 3, 4, 2, 1], barre: [9, 11, 9, 10, 9, 9] },
    'D7': { basic: [-1, -1, 0, 2, 1, 2], barre: [10, 12, 10, 11, 10, 10] },
    'D#7': { basic: [-1, 6, 5, 6, 4, 3], barre: [11, 13, 11, 12, 11, 11] },
    'Eb7': { basic: [-1, 6, 5, 6, 4, 3], barre: [11, 13, 11, 12, 11, 11] },
    'E7': { basic: [0, 2, 0, 1, 0, 0], barre: [0, 2, 0, 1, 0, 0] },
    'F7': { basic: [1, 3, 1, 2, 1, 1], barre: [1, 3, 1, 2, 1, 1] },
    'F#7': { basic: [2, 4, 2, 3, 2, 2], barre: [2, 4, 2, 3, 2, 2] },
    'Gb7': { basic: [2, 4, 2, 3, 2, 2], barre: [2, 4, 2, 3, 2, 2] },
    'G7': { basic: [3, 2, 0, 0, 0, 1], barre: [3, 5, 3, 4, 3, 3] },
    'G#7': { basic: [4, 6, 4, 5, 4, 4], barre: [4, 6, 4, 5, 4, 4] },
    'Ab7': { basic: [4, 6, 4, 5, 4, 4], barre: [4, 6, 4, 5, 4, 4] },
    'A7': { basic: [-1, 0, 2, 0, 2, 0], barre: [5, 7, 5, 6, 5, 5] },
    'A#7': { basic: [-1, 1, 3, 1, 3, 1], barre: [6, 8, 6, 7, 6, 6] },
    'Bb7': { basic: [-1, 1, 3, 1, 3, 1], barre: [6, 8, 6, 7, 6, 6] },
    'B7': { basic: [-1, 2, 1, 2, 0, 2], barre: [7, 9, 7, 8, 7, 7] },

    // Half-diminished (m7b5)
    'Cm7b5': { basic: [-1, 3, 4, 3, 4, -1], barre: [8, -1, 8, 8, 8, -1] },
    'C#m7b5': { basic: [-1, 4, 5, 4, 5, -1], barre: [9, -1, 9, 9, 9, -1] },
    'Dbm7b5': { basic: [-1, 4, 5, 4, 5, -1], barre: [9, -1, 9, 9, 9, -1] },
    'Dm7b5': { basic: [-1, -1, 0, 1, 1, 1], barre: [10, -1, 10, 10, 10, -1] },
    'D#m7b5': { basic: [-1, 6, 7, 6, 7, -1], barre: [11, -1, 11, 11, 11, -1] },
    'Ebm7b5': { basic: [-1, 6, 7, 6, 7, -1], barre: [11, -1, 11, 11, 11, -1] },
    'Em7b5': { basic: [0, 1, 0, 0, 3, 0], barre: [0, 1, 0, 0, 3, 0] },
    'Fm7b5': { basic: [1, 2, 1, 1, 4, 1], barre: [1, 2, 1, 1, 4, 1] },
    'F#m7b5': { basic: [2, 3, 2, 2, 5, 2], barre: [2, 3, 2, 2, 5, 2] },
    'Gbm7b5': { basic: [2, 3, 2, 2, 5, 2], barre: [2, 3, 2, 2, 5, 2] },
    'Gm7b5': { basic: [3, 4, 3, 3, 6, 3], barre: [3, 4, 3, 3, 6, 3] },
    'G#m7b5': { basic: [4, 5, 4, 4, 7, 4], barre: [4, 5, 4, 4, 7, 4] },
    'Abm7b5': { basic: [4, 5, 4, 4, 7, 4], barre: [4, 5, 4, 4, 7, 4] },
    'Am7b5': { basic: [-1, 0, 1, 0, 1, 0], barre: [5, 6, 5, 5, 8, 5] },
    'A#m7b5': { basic: [-1, 1, 2, 1, 2, 1], barre: [6, 7, 6, 6, 9, 6] },
    'Bbm7b5': { basic: [-1, 1, 2, 1, 2, 1], barre: [6, 7, 6, 6, 9, 6] },
    'Bm7b5': { basic: [-1, 2, 3, 2, 3, 2], barre: [7, 8, 7, 7, 10, 7] },
};

// String names and open notes
export const guitarStrings = ['E', 'A', 'D', 'G', 'B', 'e'];
export const openStringNotes = ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'];

// Get note name from string and fret
const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const openStringIndices = [4, 9, 2, 7, 11, 4]; // E, A, D, G, B, E in semitones from C

export function getNoteAtFret(stringIndex, fret) {
    if (fret < 0) return null; // Muted
    const noteIndex = (openStringIndices[stringIndex] + fret) % 12;
    return noteNames[noteIndex];
}

// Get chord fingering data
export function getChordFingering(chordName, complexity = 'basic') {
    // Normalize chord name - handle various suffixes
    let normalizedName = chordName;

    // Try direct lookup first
    if (guitarChords[normalizedName]) {
        const chord = guitarChords[normalizedName];
        return chord[complexity] || chord.basic;
    }

    // Handle extended chord variations - fall back to base chord
    const variations = ['maj9', 'm9', '9', 'maj13', 'm13', '13', 'add9', 'sus2', 'sus4', '6', 'm6'];
    for (const variation of variations) {
        if (chordName.endsWith(variation)) {
            const baseChord = chordName.replace(variation, '');
            // Try to find a 7th chord version or base
            const tryChords = [
                baseChord + (variation.startsWith('m') && !variation.startsWith('maj') ? 'm7' : 'maj7'),
                baseChord + (variation.startsWith('m') && !variation.startsWith('maj') ? 'm' : ''),
                baseChord
            ];
            for (const tryChord of tryChords) {
                if (guitarChords[tryChord]) {
                    const chord = guitarChords[tryChord];
                    return chord[complexity] || chord.basic;
                }
            }
        }
    }

    // Last resort - try without any suffix
    const rootMatch = chordName.match(/^([A-G][#b]?)/);
    if (rootMatch && guitarChords[rootMatch[1]]) {
        const chord = guitarChords[rootMatch[1]];
        return chord[complexity] || chord.basic;
    }

    return null;
}

// Complexity levels
export const complexityLevels = {
    basic: 'Open Position',
    barre: 'Barre Chords'
};
