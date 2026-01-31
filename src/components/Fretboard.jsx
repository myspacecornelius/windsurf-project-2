import { useEffect, useMemo, useState } from 'react';
import {
    TUNINGS,
    findChordPositions,
    findScalePositions,
    generateFretboardData,
    getNoteAtPosition
} from '../data/musicTheory';
import { initFretboardAudio, playNote } from '../utils/fretboardAudio';

// Fret marker positions (standard guitar dots)
const FRET_MARKERS = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
const DOUBLE_MARKERS = [12, 24]; // Octave markers

export default function Fretboard({
    tuning = 'standard',
    numFrets = 15,
    rootNote = 'C',
    mode = 'scale', // 'scale', 'chord', 'notes'
    scaleType = 'major',
    chordType = 'major',
    highlightedNotes = [],
    useFlats = false,
    leftHanded = false,
    showNoteNames = true,
    showIntervals = false,
    timbre = 'acoustic',
    onNoteClick = null,
}) {
    const [audioReady, setAudioReady] = useState(false);
    const [activeNote, setActiveNote] = useState(null);

    // Initialize audio on mount
    useEffect(() => {
        initFretboardAudio().then(setAudioReady);
    }, []);

    // Generate fretboard data
    const fretboardData = useMemo(() => {
        return generateFretboardData(tuning, numFrets, useFlats);
    }, [tuning, numFrets, useFlats]);

    // Get highlighted positions based on mode
    const highlightedPositions = useMemo(() => {
        if (mode === 'scale') {
            return findScalePositions(rootNote, scaleType, tuning, numFrets, useFlats);
        } else if (mode === 'chord') {
            return findChordPositions(rootNote, chordType, tuning, numFrets, useFlats);
        } else if (mode === 'notes' && highlightedNotes.length > 0) {
            // Custom note highlighting
            const positions = [];
            const tuningData = TUNINGS[tuning];
            for (let stringIndex = 0; stringIndex < tuningData.notes.length; stringIndex++) {
                for (let fret = 0; fret <= numFrets; fret++) {
                    const noteData = getNoteAtPosition(stringIndex, fret, tuning, useFlats);
                    if (noteData && highlightedNotes.includes(noteData.note)) {
                        positions.push({ stringIndex, fret, ...noteData, isRoot: noteData.note === rootNote });
                    }
                }
            }
            return positions;
        }
        return [];
    }, [mode, rootNote, scaleType, chordType, tuning, numFrets, useFlats, highlightedNotes]);

    // Check if a position is highlighted
    const isHighlighted = (stringIndex, fret) => {
        return highlightedPositions.some(p => p.stringIndex === stringIndex && p.fret === fret);
    };

    // Get position data
    const getPositionData = (stringIndex, fret) => {
        return highlightedPositions.find(p => p.stringIndex === stringIndex && p.fret === fret);
    };

    // Handle note click
    const handleNoteClick = async (stringIndex, fret) => {
        const noteData = getNoteAtPosition(stringIndex, fret, tuning, useFlats);
        if (!noteData) return;

        setActiveNote({ stringIndex, fret });

        if (audioReady) {
            await playNote(noteData.midiNote, timbre);
        }

        if (onNoteClick) {
            onNoteClick(noteData, stringIndex, fret);
        }

        // Clear active state after animation
        setTimeout(() => setActiveNote(null), 300);
    };

    // Get tuning data
    // IMPORTANT: Display strings with HIGH E at TOP, LOW E at BOTTOM
    // This matches how a guitarist looks down at their guitar
    // TUNINGS.notes = ['E', 'A', 'D', 'G', 'B', 'E'] where index 0 = low E (thickest)
    // We reverse so display order is: E(high), B, G, D, A, E(low) from top to bottom
    const tuningData = TUNINGS[tuning];
    const numStrings = tuningData.notes.length;

    // For right-handed: reverse the array so high E (index 5) displays first (at top)
    // For left-handed: keep original order
    const strings = leftHanded
        ? tuningData.notes
        : [...tuningData.notes].reverse();

    // stringIndices maps display position to actual string index for note calculations
    // For right-handed: display row 0 = string 5 (high E), display row 5 = string 0 (low E)
    const stringIndices = leftHanded
        ? Array.from({ length: numStrings }, (_, i) => i)
        : Array.from({ length: numStrings }, (_, i) => numStrings - 1 - i);

    // Fret numbers for display
    const frets = Array.from({ length: numFrets + 1 }, (_, i) => i);
    const displayFrets = leftHanded ? [...frets].reverse() : frets;

    return (
        <div className="w-full overflow-x-auto">
            <div className="min-w-[800px]">
                {/* Fret numbers */}
                <div className="flex mb-1">
                    <div className="w-12 shrink-0" /> {/* Spacer for string labels */}
                    {displayFrets.map((fret, idx) => (
                        <div
                            key={idx}
                            className={`flex-1 text-center text-xs font-mono ${DOUBLE_MARKERS.includes(fret)
                                ? 'text-orange-400 font-bold'
                                : 'text-slate-500'
                                }`}
                        >
                            {fret}
                        </div>
                    ))}
                </div>

                {/* Fretboard */}
                <div className="relative bg-gradient-to-b from-amber-900 to-amber-950 rounded-lg p-2 border border-amber-800/50">
                    {/* Fret markers (dots) */}
                    <div className="absolute inset-0 flex pointer-events-none">
                        <div className="w-12 shrink-0" />
                        {displayFrets.map((fret, idx) => (
                            <div key={idx} className="flex-1 flex items-center justify-center">
                                {FRET_MARKERS.includes(fret) && (
                                    <div className={`flex ${DOUBLE_MARKERS.includes(fret) ? 'flex-col gap-2' : ''}`}>
                                        <div className="w-3 h-3 rounded-full bg-slate-300/20" />
                                        {DOUBLE_MARKERS.includes(fret) && (
                                            <div className="w-3 h-3 rounded-full bg-slate-300/20" />
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Strings and frets */}
                    {stringIndices.map((stringIndex, displayIdx) => (
                        <div key={displayIdx} className="flex items-center h-10 relative">
                            {/* String label */}
                            <div className="w-12 shrink-0 text-center text-sm font-mono text-slate-400 font-medium">
                                {strings[displayIdx]}
                            </div>

                            {/* Frets */}
                            {displayFrets.map((fret, fretDisplayIdx) => {
                                const actualFret = leftHanded ? displayFrets[displayFrets.length - 1 - fretDisplayIdx] : fret;
                                const noteData = getNoteAtPosition(stringIndex, actualFret, tuning, useFlats);
                                const highlighted = isHighlighted(stringIndex, actualFret);
                                const posData = getPositionData(stringIndex, actualFret);
                                const isRoot = posData?.isRoot;
                                const isActive = activeNote?.stringIndex === stringIndex && activeNote?.fret === actualFret;

                                return (
                                    <div
                                        key={fretDisplayIdx}
                                        className={`flex-1 h-full relative flex items-center justify-center cursor-pointer
                      ${actualFret === 0 ? 'bg-slate-800/50' : ''}
                      ${actualFret > 0 ? 'border-r border-slate-600/50' : ''}
                    `}
                                        onClick={() => handleNoteClick(stringIndex, actualFret)}
                                    >
                                        {/* String line */}
                                        <div
                                            className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-px ${stringIndex < 3 ? 'bg-slate-400' : 'bg-slate-300'
                                                }`}
                                            style={{ height: stringIndex < 2 ? '2px' : stringIndex < 4 ? '1.5px' : '1px' }}
                                        />

                                        {/* Note indicator */}
                                        {(highlighted || isActive) && (
                                            <div
                                                className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-150
                          ${isRoot
                                                        ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/50'
                                                        : highlighted
                                                            ? 'bg-slate-700 text-white border-2 border-slate-500'
                                                            : 'bg-slate-600 text-white'
                                                    }
                          ${isActive ? 'scale-125 ring-2 ring-white/50' : ''}
                        `}
                                            >
                                                {showIntervals && posData?.interval
                                                    ? posData.interval
                                                    : showIntervals && posData?.degree
                                                        ? posData.degree
                                                        : showNoteNames
                                                            ? noteData?.note
                                                            : ''
                                                }
                                            </div>
                                        )}

                                        {/* Hover state for non-highlighted notes */}
                                        {!highlighted && (
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                                <div className="w-6 h-6 rounded-full bg-slate-600/50 flex items-center justify-center text-xs text-slate-300">
                                                    {noteData?.note}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ))}

                    {/* Nut (0 fret) indicator */}
                    <div
                        className="absolute left-12 top-0 bottom-0 w-1 bg-slate-200 rounded-full"
                        style={{ left: leftHanded ? 'auto' : '48px', right: leftHanded ? '0' : 'auto' }}
                    />
                </div>

                {/* Legend */}
                <div className="flex items-center gap-6 mt-4 text-sm text-slate-400">
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-orange-500" />
                        <span>Root</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-slate-700 border-2 border-slate-500" />
                        <span>Scale/Chord tone</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-slate-300/20" />
                        <span>Fret marker</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                            <div className="w-2 h-2 rounded-full bg-slate-300/20" />
                            <div className="w-2 h-2 rounded-full bg-slate-300/20" />
                        </div>
                        <span>Octave (12th fret)</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
