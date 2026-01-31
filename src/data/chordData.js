// All 12 keys
export const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const keysFlat = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

// Roman numerals for major and minor keys
export const romanNumerals = {
    major: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'],
    minor: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII']
};

// Popular chord progressions (Roman numerals)
export const popProgressions = {
    major: [
        ['I', 'V', 'vi', 'IV'],      // Most popular pop progression
        ['I', 'IV', 'V', 'I'],       // Classic
        ['I', 'vi', 'IV', 'V'],      // 50s progression
        ['I', 'IV', 'vi', 'V'],      // Axis progression variant
        ['I', 'V', 'IV', 'I'],       // Rock progression
        ['I', 'ii', 'V', 'I'],       // Jazz turnaround
        ['I', 'IV', 'I', 'V'],       // Country/Folk
        ['vi', 'IV', 'I', 'V'],      // Minor start pop
    ],
    minor: [
        ['i', 'VI', 'III', 'VII'],   // Andalusian cadence variant
        ['i', 'iv', 'VII', 'III'],   // Minor pop
        ['i', 'VII', 'VI', 'VII'],   // Epic minor
        ['i', 'iv', 'v', 'i'],       // Natural minor
        ['i', 'VI', 'iv', 'V'],      // Dramatic minor
        ['i', 'III', 'VII', 'VI'],   // Alternative minor
        ['i', 'iv', 'VI', 'V'],      // Emotional minor
        ['i', 'VII', 'VI', 'V'],     // Descending minor
    ]
};

// Diatonic chords for all 12 keys - Major
export const chords = {
    major: {
        basic: {
            'C': ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'],
            'C#': ['C#', 'D#m', 'E#m', 'F#', 'G#', 'A#m', 'B#dim'],
            'Db': ['Db', 'Ebm', 'Fm', 'Gb', 'Ab', 'Bbm', 'Cdim'],
            'D': ['D', 'Em', 'F#m', 'G', 'A', 'Bm', 'C#dim'],
            'D#': ['D#', 'E#m', 'Fxm', 'G#', 'A#', 'B#m', 'Cxdim'],
            'Eb': ['Eb', 'Fm', 'Gm', 'Ab', 'Bb', 'Cm', 'Ddim'],
            'E': ['E', 'F#m', 'G#m', 'A', 'B', 'C#m', 'D#dim'],
            'F': ['F', 'Gm', 'Am', 'Bb', 'C', 'Dm', 'Edim'],
            'F#': ['F#', 'G#m', 'A#m', 'B', 'C#', 'D#m', 'E#dim'],
            'Gb': ['Gb', 'Abm', 'Bbm', 'Cb', 'Db', 'Ebm', 'Fdim'],
            'G': ['G', 'Am', 'Bm', 'C', 'D', 'Em', 'F#dim'],
            'G#': ['G#', 'A#m', 'B#m', 'C#', 'D#', 'E#m', 'Fxdim'],
            'Ab': ['Ab', 'Bbm', 'Cm', 'Db', 'Eb', 'Fm', 'Gdim'],
            'A': ['A', 'Bm', 'C#m', 'D', 'E', 'F#m', 'G#dim'],
            'A#': ['A#', 'B#m', 'Cxm', 'D#', 'E#', 'Fxm', 'Gxdim'],
            'Bb': ['Bb', 'Cm', 'Dm', 'Eb', 'F', 'Gm', 'Adim'],
            'B': ['B', 'C#m', 'D#m', 'E', 'F#', 'G#m', 'A#dim'],
        },
        extended: {
            'C': ['Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7', 'Am7', 'Bm7b5'],
            'C#': ['C#maj7', 'D#m7', 'E#m7', 'F#maj7', 'G#7', 'A#m7', 'B#m7b5'],
            'Db': ['Dbmaj7', 'Ebm7', 'Fm7', 'Gbmaj7', 'Ab7', 'Bbm7', 'Cm7b5'],
            'D': ['Dmaj7', 'Em7', 'F#m7', 'Gmaj7', 'A7', 'Bm7', 'C#m7b5'],
            'D#': ['D#maj7', 'E#m7', 'Fxm7', 'G#maj7', 'A#7', 'B#m7', 'Cxm7b5'],
            'Eb': ['Ebmaj7', 'Fm7', 'Gm7', 'Abmaj7', 'Bb7', 'Cm7', 'Dm7b5'],
            'E': ['Emaj7', 'F#m7', 'G#m7', 'Amaj7', 'B7', 'C#m7', 'D#m7b5'],
            'F': ['Fmaj7', 'Gm7', 'Am7', 'Bbmaj7', 'C7', 'Dm7', 'Em7b5'],
            'F#': ['F#maj7', 'G#m7', 'A#m7', 'Bmaj7', 'C#7', 'D#m7', 'E#m7b5'],
            'Gb': ['Gbmaj7', 'Abm7', 'Bbm7', 'Cbmaj7', 'Db7', 'Ebm7', 'Fm7b5'],
            'G': ['Gmaj7', 'Am7', 'Bm7', 'Cmaj7', 'D7', 'Em7', 'F#m7b5'],
            'G#': ['G#maj7', 'A#m7', 'B#m7', 'C#maj7', 'D#7', 'E#m7', 'Fxm7b5'],
            'Ab': ['Abmaj7', 'Bbm7', 'Cm7', 'Dbmaj7', 'Eb7', 'Fm7', 'Gm7b5'],
            'A': ['Amaj7', 'Bm7', 'C#m7', 'Dmaj7', 'E7', 'F#m7', 'G#m7b5'],
            'A#': ['A#maj7', 'B#m7', 'Cxm7', 'D#maj7', 'E#7', 'Fxm7', 'Gxm7b5'],
            'Bb': ['Bbmaj7', 'Cm7', 'Dm7', 'Ebmaj7', 'F7', 'Gm7', 'Am7b5'],
            'B': ['Bmaj7', 'C#m7', 'D#m7', 'Emaj7', 'F#7', 'G#m7', 'A#m7b5'],
        }
    },
    minor: {
        basic: {
            'C': ['Cm', 'Ddim', 'Eb', 'Fm', 'Gm', 'Ab', 'Bb'],
            'C#': ['C#m', 'D#dim', 'E', 'F#m', 'G#m', 'A', 'B'],
            'Db': ['Dbm', 'Ebdim', 'Fb', 'Gbm', 'Abm', 'Bbb', 'Cb'],
            'D': ['Dm', 'Edim', 'F', 'Gm', 'Am', 'Bb', 'C'],
            'D#': ['D#m', 'E#dim', 'F#', 'G#m', 'A#m', 'B', 'C#'],
            'Eb': ['Ebm', 'Fdim', 'Gb', 'Abm', 'Bbm', 'Cb', 'Db'],
            'E': ['Em', 'F#dim', 'G', 'Am', 'Bm', 'C', 'D'],
            'F': ['Fm', 'Gdim', 'Ab', 'Bbm', 'Cm', 'Db', 'Eb'],
            'F#': ['F#m', 'G#dim', 'A', 'Bm', 'C#m', 'D', 'E'],
            'Gb': ['Gbm', 'Abdim', 'Bbb', 'Cbm', 'Dbm', 'Ebb', 'Fb'],
            'G': ['Gm', 'Adim', 'Bb', 'Cm', 'Dm', 'Eb', 'F'],
            'G#': ['G#m', 'A#dim', 'B', 'C#m', 'D#m', 'E', 'F#'],
            'Ab': ['Abm', 'Bbdim', 'Cb', 'Dbm', 'Ebm', 'Fb', 'Gb'],
            'A': ['Am', 'Bdim', 'C', 'Dm', 'Em', 'F', 'G'],
            'A#': ['A#m', 'B#dim', 'C#', 'D#m', 'E#m', 'F#', 'G#'],
            'Bb': ['Bbm', 'Cdim', 'Db', 'Ebm', 'Fm', 'Gb', 'Ab'],
            'B': ['Bm', 'C#dim', 'D', 'Em', 'F#m', 'G', 'A'],
        },
        extended: {
            'C': ['Cm7', 'Dm7b5', 'Ebmaj7', 'Fm7', 'Gm7', 'Abmaj7', 'Bb7'],
            'C#': ['C#m7', 'D#m7b5', 'Emaj7', 'F#m7', 'G#m7', 'Amaj7', 'B7'],
            'Db': ['Dbm7', 'Ebm7b5', 'Fbmaj7', 'Gbm7', 'Abm7', 'Bbbmaj7', 'Cb7'],
            'D': ['Dm7', 'Em7b5', 'Fmaj7', 'Gm7', 'Am7', 'Bbmaj7', 'C7'],
            'D#': ['D#m7', 'E#m7b5', 'F#maj7', 'G#m7', 'A#m7', 'Bmaj7', 'C#7'],
            'Eb': ['Ebm7', 'Fm7b5', 'Gbmaj7', 'Abm7', 'Bbm7', 'Cbmaj7', 'Db7'],
            'E': ['Em7', 'F#m7b5', 'Gmaj7', 'Am7', 'Bm7', 'Cmaj7', 'D7'],
            'F': ['Fm7', 'Gm7b5', 'Abmaj7', 'Bbm7', 'Cm7', 'Dbmaj7', 'Eb7'],
            'F#': ['F#m7', 'G#m7b5', 'Amaj7', 'Bm7', 'C#m7', 'Dmaj7', 'E7'],
            'Gb': ['Gbm7', 'Abm7b5', 'Bbbmaj7', 'Cbm7', 'Dbm7', 'Ebbmaj7', 'Fb7'],
            'G': ['Gm7', 'Am7b5', 'Bbmaj7', 'Cm7', 'Dm7', 'Ebmaj7', 'F7'],
            'G#': ['G#m7', 'A#m7b5', 'Bmaj7', 'C#m7', 'D#m7', 'Emaj7', 'F#7'],
            'Ab': ['Abm7', 'Bbm7b5', 'Cbmaj7', 'Dbm7', 'Ebm7', 'Fbmaj7', 'Gb7'],
            'A': ['Am7', 'Bm7b5', 'Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7'],
            'A#': ['A#m7', 'B#m7b5', 'C#maj7', 'D#m7', 'E#m7', 'F#maj7', 'G#7'],
            'Bb': ['Bbm7', 'Cm7b5', 'Dbmaj7', 'Ebm7', 'Fm7', 'Gbmaj7', 'Ab7'],
            'B': ['Bm7', 'C#m7b5', 'Dmaj7', 'Em7', 'F#m7', 'Gmaj7', 'A7'],
        }
    }
};

// Note frequencies and chord-to-notes mapping
const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Helper to get note with octave
function getNoteIndex(note) {
    const noteName = note.replace(/[0-9]/g, '');
    return noteNames.indexOf(noteName);
}

// Build chord notes based on chord type
function buildChordNotes(root, type, octave = 4) {
    const rootIndex = noteNames.indexOf(root.replace(/b/, '').replace(/#/, ''));
    let actualRootIndex = rootIndex;

    // Handle flats and sharps
    if (root.includes('#')) {
        actualRootIndex = (rootIndex + 1) % 12;
    } else if (root.includes('b')) {
        actualRootIndex = (rootIndex + 11) % 12;
    } else {
        actualRootIndex = noteNames.indexOf(root);
    }

    // Interval patterns (semitones from root)
    const patterns = {
        'major': [0, 4, 7],
        'minor': [0, 3, 7],
        'dim': [0, 3, 6],
        'aug': [0, 4, 8],
        'maj7': [0, 4, 7, 11],
        'm7': [0, 3, 7, 10],
        '7': [0, 4, 7, 10],
        'm7b5': [0, 3, 6, 10],
        'dim7': [0, 3, 6, 9],
        'maj9': [0, 4, 7, 11, 14],
        'm9': [0, 3, 7, 10, 14],
        '9': [0, 4, 7, 10, 14],
        'maj13': [0, 4, 7, 11, 14, 21],
        'm13': [0, 3, 7, 10, 14, 21],
        '13': [0, 4, 7, 10, 14, 21],
        'sus2': [0, 2, 7],
        'sus4': [0, 5, 7],
        'add9': [0, 4, 7, 14],
        '6': [0, 4, 7, 9],
        'm6': [0, 3, 7, 9],
    };

    const pattern = patterns[type] || patterns['major'];
    const notes = [];

    pattern.forEach(interval => {
        const noteIndex = (actualRootIndex + interval) % 12;
        const noteOctave = octave + Math.floor((actualRootIndex + interval) / 12);
        notes.push(`${noteNames[noteIndex]}${noteOctave}`);
    });

    return notes;
}

// Parse chord name to get root and type
function parseChordName(chordName) {
    // Handle special cases
    let root = '';
    let type = 'major';

    // Extract root note (handle flats and sharps)
    if (chordName.length >= 2 && (chordName[1] === '#' || chordName[1] === 'b')) {
        root = chordName.substring(0, 2);
        chordName = chordName.substring(2);
    } else {
        root = chordName[0];
        chordName = chordName.substring(1);
    }

    // Determine chord type
    if (chordName === '' || chordName === 'M') {
        type = 'major';
    } else if (chordName === 'm') {
        type = 'minor';
    } else if (chordName === 'dim' || chordName === '°') {
        type = 'dim';
    } else if (chordName === 'aug' || chordName === '+') {
        type = 'aug';
    } else if (chordName === 'maj7' || chordName === 'M7') {
        type = 'maj7';
    } else if (chordName === 'm7') {
        type = 'm7';
    } else if (chordName === '7') {
        type = '7';
    } else if (chordName === 'm7b5' || chordName === 'ø' || chordName === 'ø7') {
        type = 'm7b5';
    } else if (chordName === 'dim7' || chordName === '°7') {
        type = 'dim7';
    } else if (chordName === 'maj9' || chordName === 'M9') {
        type = 'maj9';
    } else if (chordName === 'm9') {
        type = 'm9';
    } else if (chordName === '9') {
        type = '9';
    } else if (chordName === 'maj13' || chordName === 'M13') {
        type = 'maj13';
    } else if (chordName === 'm13') {
        type = 'm13';
    } else if (chordName === '13') {
        type = '13';
    } else if (chordName === 'sus2') {
        type = 'sus2';
    } else if (chordName === 'sus4') {
        type = 'sus4';
    } else if (chordName === 'add9') {
        type = 'add9';
    } else if (chordName === '6') {
        type = '6';
    } else if (chordName === 'm6') {
        type = 'm6';
    }

    return { root, type };
}

// Get notes for any chord
export function getChordNotes(chordName, octave = 4) {
    const { root, type } = parseChordName(chordName);
    return buildChordNotes(root, type, octave);
}

// Get roman numeral for a chord position
export function getRomanNumeral(position, keyType, chordType = 'basic') {
    const numerals = romanNumerals[keyType];
    let numeral = numerals[position] || 'I';

    // Add 7 suffix for extended chords
    if (chordType === 'extended') {
        if (numeral.includes('°')) {
            numeral = numeral.replace('°', 'ø7');
        } else if (numeral === numeral.toUpperCase()) {
            // Major chord
            if (position === 4) { // V chord gets dominant 7
                numeral += '7';
            } else {
                numeral += 'maj7';
            }
        } else {
            // Minor chord
            numeral += '7';
        }
    }

    return numeral;
}

// Chord variation types for extended generation
export const chordVariations = {
    major: ['maj9', 'maj13', 'add9', '6', 'sus2', 'sus4'],
    minor: ['m9', 'm13', 'm6', 'sus2', 'sus4'],
    dominant: ['9', '13', 'sus4'],
    diminished: ['dim7', 'm7b5']
};

// Apply variation to a chord
export function applyVariation(baseChord, variationType) {
    const { root } = parseChordName(baseChord);

    // Determine base chord quality
    const isMinor = baseChord.includes('m') && !baseChord.includes('maj');
    const isDominant = baseChord.includes('7') && !baseChord.includes('maj7') && !baseChord.includes('m7');
    const isDiminished = baseChord.includes('dim') || baseChord.includes('°') || baseChord.includes('m7b5');

    let variations;
    if (isDiminished) {
        variations = chordVariations.diminished;
    } else if (isDominant) {
        variations = chordVariations.dominant;
    } else if (isMinor) {
        variations = chordVariations.minor;
    } else {
        variations = chordVariations.major;
    }

    // Random chance to apply variation
    if (Math.random() < 0.4) {
        const variation = variations[Math.floor(Math.random() * variations.length)];
        return root + variation;
    }

    return baseChord;
}
