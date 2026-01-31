import { applyVariation, chords, getChordNotes, getRomanNumeral, popProgressions, romanNumerals } from '../data/chordData';

// Generate a chord progression
export function generateProgression(options) {
    const {
        keyLetter,
        keyType,
        numChords,
        makeItPop,
        includeVariations
    } = options;

    const progression = [];
    const chordSet = includeVariations ? 'extended' : 'basic';

    // Get the chord list for this key
    const keyChords = chords[keyType]?.[chordSet]?.[keyLetter];

    if (!keyChords) {
        console.error(`No chords found for ${keyLetter} ${keyType}`);
        return [];
    }

    if (makeItPop) {
        // Use popular progression patterns
        const patterns = popProgressions[keyType];
        const selectedPattern = patterns[Math.floor(Math.random() * patterns.length)];
        const numeralList = romanNumerals[keyType];

        for (let i = 0; i < numChords; i++) {
            const patternIndex = i % selectedPattern.length;
            const targetNumeral = selectedPattern[patternIndex];

            // Find the index of this roman numeral
            let chordIndex = -1;
            for (let j = 0; j < numeralList.length; j++) {
                // Normalize comparison (remove degree markers)
                const normalizedTarget = targetNumeral.replace('°', '').toLowerCase();
                const normalizedNumeral = numeralList[j].replace('°', '').toLowerCase();
                if (normalizedTarget === normalizedNumeral) {
                    chordIndex = j;
                    break;
                }
            }

            if (chordIndex === -1) {
                // Fallback: try to match by position
                const numeralMap = {
                    'i': 0, 'I': 0,
                    'ii': 1, 'II': 1, 'ii°': 1,
                    'iii': 2, 'III': 2,
                    'iv': 3, 'IV': 3,
                    'v': 4, 'V': 4,
                    'vi': 5, 'VI': 5,
                    'vii': 6, 'VII': 6, 'vii°': 6
                };
                chordIndex = numeralMap[targetNumeral] ?? 0;
            }

            let chord = keyChords[chordIndex];
            const romanNum = getRomanNumeral(chordIndex, keyType, chordSet);

            // Apply variations if enabled
            if (includeVariations) {
                chord = applyVariation(chord, keyType);
            }

            const notes = getChordNotes(chord);

            progression.push({
                chord,
                romanNumeral: romanNum,
                notes,
                position: chordIndex
            });
        }
    } else {
        // Standard random generation from diatonic chords
        const usedIndices = [];

        for (let i = 0; i < numChords; i++) {
            let chordIndex;

            // Try to avoid immediate repetition
            if (i === 0) {
                // Start with tonic (I or i) 60% of the time
                chordIndex = Math.random() < 0.6 ? 0 : Math.floor(Math.random() * keyChords.length);
            } else {
                // Avoid repeating the same chord twice in a row
                do {
                    chordIndex = Math.floor(Math.random() * keyChords.length);
                } while (chordIndex === usedIndices[usedIndices.length - 1] && keyChords.length > 1);
            }

            usedIndices.push(chordIndex);

            let chord = keyChords[chordIndex];
            const romanNum = getRomanNumeral(chordIndex, keyType, chordSet);

            // Apply variations if enabled
            if (includeVariations) {
                chord = applyVariation(chord, keyType);
            }

            const notes = getChordNotes(chord);

            progression.push({
                chord,
                romanNumeral: romanNum,
                notes,
                position: chordIndex
            });
        }
    }

    return progression;
}

// Get display-friendly key name
export function getKeyDisplayName(keyLetter, keyType) {
    const typeDisplay = keyType === 'major' ? 'Major' : 'Minor';
    return `${keyLetter} ${typeDisplay}`;
}
