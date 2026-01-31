// ============================================
// MUSIC THEORY DATA MODELS
// Core data for scales, chords, tunings, and fretboard
// ============================================

// All 12 chromatic notes (using sharps)
export const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

// Note to semitone mapping
export const NOTE_TO_SEMITONE = {
    'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3,
    'E': 4, 'Fb': 4, 'E#': 5, 'F': 5, 'F#': 6, 'Gb': 6,
    'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10,
    'B': 11, 'Cb': 11, 'B#': 0
};

// ============================================
// TUNINGS
// ============================================
export const TUNINGS = {
    standard: {
        name: 'Standard',
        notes: ['E', 'A', 'D', 'G', 'B', 'E'],
        semitones: [40, 45, 50, 55, 59, 64], // MIDI note numbers
    },
    dropD: {
        name: 'Drop D',
        notes: ['D', 'A', 'D', 'G', 'B', 'E'],
        semitones: [38, 45, 50, 55, 59, 64],
    },
    halfStepDown: {
        name: 'Half Step Down',
        notes: ['Eb', 'Ab', 'Db', 'Gb', 'Bb', 'Eb'],
        semitones: [39, 44, 49, 54, 58, 63],
    },
    fullStepDown: {
        name: 'Full Step Down',
        notes: ['D', 'G', 'C', 'F', 'A', 'D'],
        semitones: [38, 43, 48, 53, 57, 62],
    },
    openG: {
        name: 'Open G',
        notes: ['D', 'G', 'D', 'G', 'B', 'D'],
        semitones: [38, 43, 50, 55, 59, 62],
    },
    openD: {
        name: 'Open D',
        notes: ['D', 'A', 'D', 'F#', 'A', 'D'],
        semitones: [38, 45, 50, 54, 57, 62],
    },
    openE: {
        name: 'Open E',
        notes: ['E', 'B', 'E', 'G#', 'B', 'E'],
        semitones: [40, 47, 52, 56, 59, 64],
    },
    dadgad: {
        name: 'DADGAD',
        notes: ['D', 'A', 'D', 'G', 'A', 'D'],
        semitones: [38, 45, 50, 55, 57, 62],
    },
};

// ============================================
// SCALE DEFINITIONS
// Intervals in semitones from root
// ============================================
export const SCALES = {
    // Major modes
    major: {
        name: 'Major (Ionian)',
        intervals: [0, 2, 4, 5, 7, 9, 11],
        category: 'Major Modes',
        description: 'The foundation of Western music',
    },
    dorian: {
        name: 'Dorian',
        intervals: [0, 2, 3, 5, 7, 9, 10],
        category: 'Major Modes',
        description: 'Minor scale with raised 6th',
    },
    phrygian: {
        name: 'Phrygian',
        intervals: [0, 1, 3, 5, 7, 8, 10],
        category: 'Major Modes',
        description: 'Spanish/Flamenco flavor',
    },
    lydian: {
        name: 'Lydian',
        intervals: [0, 2, 4, 6, 7, 9, 11],
        category: 'Major Modes',
        description: 'Major with raised 4th - dreamy quality',
    },
    mixolydian: {
        name: 'Mixolydian',
        intervals: [0, 2, 4, 5, 7, 9, 10],
        category: 'Major Modes',
        description: 'Major with flat 7th - bluesy/rock',
    },
    aeolian: {
        name: 'Natural Minor (Aeolian)',
        intervals: [0, 2, 3, 5, 7, 8, 10],
        category: 'Major Modes',
        description: 'The natural minor scale',
    },
    locrian: {
        name: 'Locrian',
        intervals: [0, 1, 3, 5, 6, 8, 10],
        category: 'Major Modes',
        description: 'Diminished quality - rarely used',
    },

    // Minor scales
    harmonicMinor: {
        name: 'Harmonic Minor',
        intervals: [0, 2, 3, 5, 7, 8, 11],
        category: 'Minor Scales',
        description: 'Natural minor with raised 7th',
    },
    melodicMinor: {
        name: 'Melodic Minor',
        intervals: [0, 2, 3, 5, 7, 9, 11],
        category: 'Minor Scales',
        description: 'Jazz minor scale',
    },

    // Pentatonic scales
    majorPentatonic: {
        name: 'Major Pentatonic',
        intervals: [0, 2, 4, 7, 9],
        category: 'Pentatonic',
        description: 'Five-note major scale - very versatile',
    },
    minorPentatonic: {
        name: 'Minor Pentatonic',
        intervals: [0, 3, 5, 7, 10],
        category: 'Pentatonic',
        description: 'The blues/rock foundation',
    },

    // Blues scales
    blues: {
        name: 'Blues',
        intervals: [0, 3, 5, 6, 7, 10],
        category: 'Blues',
        description: 'Minor pentatonic with blue note',
    },
    majorBlues: {
        name: 'Major Blues',
        intervals: [0, 2, 3, 4, 7, 9],
        category: 'Blues',
        description: 'Major pentatonic with blue note',
    },

    // Exotic scales
    wholeTone: {
        name: 'Whole Tone',
        intervals: [0, 2, 4, 6, 8, 10],
        category: 'Exotic',
        description: 'Dreamy, ambiguous quality',
    },
    diminished: {
        name: 'Diminished (W-H)',
        intervals: [0, 2, 3, 5, 6, 8, 9, 11],
        category: 'Exotic',
        description: 'Whole-half diminished pattern',
    },
    chromatic: {
        name: 'Chromatic',
        intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        category: 'Exotic',
        description: 'All 12 notes',
    },
};

// ============================================
// CHORD DEFINITIONS
// Intervals in semitones from root
// ============================================
export const CHORD_TYPES = {
    // Triads
    major: {
        name: 'Major',
        symbol: '',
        intervals: [0, 4, 7],
        category: 'Triads',
    },
    minor: {
        name: 'Minor',
        symbol: 'm',
        intervals: [0, 3, 7],
        category: 'Triads',
    },
    diminished: {
        name: 'Diminished',
        symbol: 'dim',
        intervals: [0, 3, 6],
        category: 'Triads',
    },
    augmented: {
        name: 'Augmented',
        symbol: 'aug',
        intervals: [0, 4, 8],
        category: 'Triads',
    },
    sus2: {
        name: 'Suspended 2nd',
        symbol: 'sus2',
        intervals: [0, 2, 7],
        category: 'Triads',
    },
    sus4: {
        name: 'Suspended 4th',
        symbol: 'sus4',
        intervals: [0, 5, 7],
        category: 'Triads',
    },

    // Seventh chords
    maj7: {
        name: 'Major 7th',
        symbol: 'maj7',
        intervals: [0, 4, 7, 11],
        category: 'Seventh Chords',
    },
    min7: {
        name: 'Minor 7th',
        symbol: 'm7',
        intervals: [0, 3, 7, 10],
        category: 'Seventh Chords',
    },
    dom7: {
        name: 'Dominant 7th',
        symbol: '7',
        intervals: [0, 4, 7, 10],
        category: 'Seventh Chords',
    },
    dim7: {
        name: 'Diminished 7th',
        symbol: 'dim7',
        intervals: [0, 3, 6, 9],
        category: 'Seventh Chords',
    },
    m7b5: {
        name: 'Half-Diminished',
        symbol: 'm7b5',
        intervals: [0, 3, 6, 10],
        category: 'Seventh Chords',
    },
    minMaj7: {
        name: 'Minor Major 7th',
        symbol: 'mMaj7',
        intervals: [0, 3, 7, 11],
        category: 'Seventh Chords',
    },

    // Extended chords
    maj9: {
        name: 'Major 9th',
        symbol: 'maj9',
        intervals: [0, 4, 7, 11, 14],
        category: 'Extended',
    },
    min9: {
        name: 'Minor 9th',
        symbol: 'm9',
        intervals: [0, 3, 7, 10, 14],
        category: 'Extended',
    },
    dom9: {
        name: 'Dominant 9th',
        symbol: '9',
        intervals: [0, 4, 7, 10, 14],
        category: 'Extended',
    },
    add9: {
        name: 'Add 9',
        symbol: 'add9',
        intervals: [0, 4, 7, 14],
        category: 'Extended',
    },
    maj6: {
        name: 'Major 6th',
        symbol: '6',
        intervals: [0, 4, 7, 9],
        category: 'Extended',
    },
    min6: {
        name: 'Minor 6th',
        symbol: 'm6',
        intervals: [0, 3, 7, 9],
        category: 'Extended',
    },

    // Power chord
    power: {
        name: 'Power Chord',
        symbol: '5',
        intervals: [0, 7],
        category: 'Power',
    },
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Get note name from semitone value
export function getNoteFromSemitone(semitone, useFlats = false) {
    const notes = useFlats ? NOTES_FLAT : NOTES_SHARP;
    return notes[((semitone % 12) + 12) % 12];
}

// Get semitone value from note name
export function getSemitoneFromNote(note) {
    return NOTE_TO_SEMITONE[note] ?? 0;
}

// Get all notes in a scale
export function getScaleNotes(rootNote, scaleType, useFlats = false) {
    const scale = SCALES[scaleType];
    if (!scale) return [];

    const rootSemitone = getSemitoneFromNote(rootNote);
    return scale.intervals.map(interval =>
        getNoteFromSemitone(rootSemitone + interval, useFlats)
    );
}

// Get all notes in a chord
export function getChordNotes(rootNote, chordType, useFlats = false) {
    const chord = CHORD_TYPES[chordType];
    if (!chord) return [];

    const rootSemitone = getSemitoneFromNote(rootNote);
    return chord.intervals.map(interval =>
        getNoteFromSemitone(rootSemitone + interval, useFlats)
    );
}

// Get note at specific fret on specific string
export function getNoteAtPosition(stringIndex, fret, tuning = 'standard', useFlats = false) {
    const tuningData = TUNINGS[tuning];
    if (!tuningData) return null;

    const openStringSemitone = tuningData.semitones[stringIndex];
    const noteSemitone = openStringSemitone + fret;

    return {
        note: getNoteFromSemitone(noteSemitone, useFlats),
        semitone: noteSemitone,
        octave: Math.floor(noteSemitone / 12) - 1,
        midiNote: noteSemitone,
    };
}

// Check if a note is in a scale
export function isNoteInScale(note, rootNote, scaleType) {
    const scaleNotes = getScaleNotes(rootNote, scaleType);
    const noteBase = note.replace(/[0-9]/g, '');
    return scaleNotes.includes(noteBase);
}

// Check if a note is in a chord
export function isNoteInChord(note, rootNote, chordType) {
    const chordNotes = getChordNotes(rootNote, chordType);
    const noteBase = note.replace(/[0-9]/g, '');
    return chordNotes.includes(noteBase);
}

// Get interval name
export function getIntervalName(semitones) {
    const intervals = {
        0: 'R', 1: 'm2', 2: '2', 3: 'm3', 4: '3', 5: '4',
        6: 'b5', 7: '5', 8: '#5', 9: '6', 10: 'b7', 11: '7',
        12: '8', 13: 'b9', 14: '9', 15: '#9', 16: '10', 17: '11',
        18: '#11', 19: '12', 20: 'b13', 21: '13'
    };
    return intervals[semitones % 24] || semitones.toString();
}

// Get scale degree for a note in a scale
export function getScaleDegree(note, rootNote, scaleType) {
    const scaleNotes = getScaleNotes(rootNote, scaleType);
    const noteBase = note.replace(/[0-9]/g, '');
    const index = scaleNotes.indexOf(noteBase);
    if (index === -1) return null;
    return index + 1;
}

// Get chord degree for a note in a chord
export function getChordDegree(note, rootNote, chordType) {
    const chord = CHORD_TYPES[chordType];
    if (!chord) return null;

    const rootSemitone = getSemitoneFromNote(rootNote);
    const noteSemitone = getSemitoneFromNote(note);
    const interval = ((noteSemitone - rootSemitone) % 12 + 12) % 12;

    // Check extended intervals too
    const extendedInterval = interval + 12;

    if (chord.intervals.includes(interval)) {
        return getIntervalName(interval);
    } else if (chord.intervals.includes(extendedInterval)) {
        return getIntervalName(extendedInterval);
    }
    return null;
}

// Generate fretboard data for visualization
export function generateFretboardData(tuning = 'standard', numFrets = 24, useFlats = false) {
    const tuningData = TUNINGS[tuning];
    if (!tuningData) return [];

    const fretboard = [];

    for (let stringIndex = 0; stringIndex < tuningData.notes.length; stringIndex++) {
        const stringData = [];
        for (let fret = 0; fret <= numFrets; fret++) {
            stringData.push(getNoteAtPosition(stringIndex, fret, tuning, useFlats));
        }
        fretboard.push(stringData);
    }

    return fretboard;
}

// Get all positions of a note on the fretboard
export function findNotePositions(note, tuning = 'standard', numFrets = 24) {
    const positions = [];
    const tuningData = TUNINGS[tuning];
    if (!tuningData) return positions;

    const targetSemitone = getSemitoneFromNote(note);

    for (let stringIndex = 0; stringIndex < tuningData.notes.length; stringIndex++) {
        for (let fret = 0; fret <= numFrets; fret++) {
            const noteData = getNoteAtPosition(stringIndex, fret, tuning);
            if (noteData && (noteData.semitone % 12) === targetSemitone) {
                positions.push({ stringIndex, fret, ...noteData });
            }
        }
    }

    return positions;
}

// Get all positions of scale notes on fretboard
export function findScalePositions(rootNote, scaleType, tuning = 'standard', numFrets = 24, useFlats = false) {
    const positions = [];
    const scaleNotes = getScaleNotes(rootNote, scaleType, useFlats);
    const tuningData = TUNINGS[tuning];
    if (!tuningData) return positions;

    for (let stringIndex = 0; stringIndex < tuningData.notes.length; stringIndex++) {
        for (let fret = 0; fret <= numFrets; fret++) {
            const noteData = getNoteAtPosition(stringIndex, fret, tuning, useFlats);
            if (noteData && scaleNotes.includes(noteData.note)) {
                const isRoot = noteData.note === rootNote;
                const degree = getScaleDegree(noteData.note, rootNote, scaleType);
                positions.push({
                    stringIndex,
                    fret,
                    ...noteData,
                    isRoot,
                    degree,
                });
            }
        }
    }

    return positions;
}

// Get all positions of chord notes on fretboard
export function findChordPositions(rootNote, chordType, tuning = 'standard', numFrets = 24, useFlats = false) {
    const positions = [];
    const chordNotes = getChordNotes(rootNote, chordType, useFlats);
    const tuningData = TUNINGS[tuning];
    if (!tuningData) return positions;

    for (let stringIndex = 0; stringIndex < tuningData.notes.length; stringIndex++) {
        for (let fret = 0; fret <= numFrets; fret++) {
            const noteData = getNoteAtPosition(stringIndex, fret, tuning, useFlats);
            if (noteData && chordNotes.includes(noteData.note)) {
                const isRoot = noteData.note === rootNote;
                const interval = getChordDegree(noteData.note, rootNote, chordType);
                positions.push({
                    stringIndex,
                    fret,
                    ...noteData,
                    isRoot,
                    interval,
                });
            }
        }
    }

    return positions;
}

// Group scales by category
export function getScalesByCategory() {
    const categories = {};
    Object.entries(SCALES).forEach(([key, scale]) => {
        if (!categories[scale.category]) {
            categories[scale.category] = [];
        }
        categories[scale.category].push({ key, ...scale });
    });
    return categories;
}

// Group chords by category
export function getChordsByCategory() {
    const categories = {};
    Object.entries(CHORD_TYPES).forEach(([key, chord]) => {
        if (!categories[chord.category]) {
            categories[chord.category] = [];
        }
        categories[chord.category].push({ key, ...chord });
    });
    return categories;
}
