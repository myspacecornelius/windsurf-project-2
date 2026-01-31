import {
    FlipHorizontal,
    Guitar,
    Hash,
    Minus,
    Music,
    Play,
    Settings2,
    Volume2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import Fretboard from '../components/Fretboard';
import {
    CHORD_TYPES,
    getChordNotes,
    getChordsByCategory,
    getScaleNotes,
    getScalesByCategory,
    NOTES_FLAT,
    NOTES_SHARP,
    SCALES,
    TUNINGS,
} from '../data/musicTheory';
import { getAvailableTimbres, initFretboardAudio, playChord, playScale } from '../utils/fretboardAudio';

export default function FretboardExplorerPage() {
    // Display settings
    const [mode, setMode] = useState('scale'); // 'scale' or 'chord'
    const [rootNote, setRootNote] = useState('C');
    const [scaleType, setScaleType] = useState('major');
    const [chordType, setChordType] = useState('major');
    const [tuning, setTuning] = useState('standard');
    const [numFrets, setNumFrets] = useState(15);
    const [useFlats, setUseFlats] = useState(false);
    const [leftHanded, setLeftHanded] = useState(false);
    const [showNoteNames, setShowNoteNames] = useState(true);
    const [showIntervals, setShowIntervals] = useState(false);
    const [timbre, setTimbre] = useState('acoustic');
    const [settingsOpen, setSettingsOpen] = useState(false);

    // Get available options
    const notes = useFlats ? NOTES_FLAT : NOTES_SHARP;
    const scaleCategories = useMemo(() => getScalesByCategory(), []);
    const chordCategories = useMemo(() => getChordsByCategory(), []);
    const timbres = getAvailableTimbres();

    // Get current scale/chord info
    const currentScale = SCALES[scaleType];
    const currentChord = CHORD_TYPES[chordType];
    const currentNotes = mode === 'scale'
        ? getScaleNotes(rootNote, scaleType, useFlats)
        : getChordNotes(rootNote, chordType, useFlats);

    // Play the current scale or chord
    const handlePlay = async () => {
        await initFretboardAudio();

        if (mode === 'scale') {
            // Get MIDI notes for the scale (starting from middle C area)
            const baseOctave = 48; // C3
            const rootOffset = NOTES_SHARP.indexOf(rootNote.replace('b', '#').replace('Db', 'C#').replace('Eb', 'D#').replace('Gb', 'F#').replace('Ab', 'G#').replace('Bb', 'A#'));
            const actualRoot = NOTES_SHARP.indexOf(rootNote) >= 0 ? NOTES_SHARP.indexOf(rootNote) : NOTES_FLAT.indexOf(rootNote);
            const scale = SCALES[scaleType];
            const midiNotes = scale.intervals.map(interval => baseOctave + actualRoot + interval);
            // Add octave
            midiNotes.push(midiNotes[0] + 12);
            await playScale(midiNotes, timbre, 120);
        } else {
            // Get MIDI notes for the chord
            const baseOctave = 48;
            const actualRoot = NOTES_SHARP.indexOf(rootNote) >= 0 ? NOTES_SHARP.indexOf(rootNote) : NOTES_FLAT.indexOf(rootNote);
            const chord = CHORD_TYPES[chordType];
            const midiNotes = chord.intervals.map(interval => baseOctave + actualRoot + interval);
            await playChord(midiNotes, timbre);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-8 max-w-7xl">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Guitar className="w-8 h-8 text-orange-400" />
                            Fretboard Explorer
                        </h1>
                        <p className="text-slate-400 mt-1">
                            Visualize scales and chords across the entire neck
                        </p>
                    </div>

                    <button
                        onClick={() => setSettingsOpen(!settingsOpen)}
                        className={`p-3 rounded-xl transition-colors ${settingsOpen
                                ? 'bg-orange-500 text-white'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                    >
                        <Settings2 className="w-5 h-5" />
                    </button>
                </div>

                {/* Main Controls */}
                <div className="bg-slate-800/50 rounded-2xl p-6 mb-6 border border-slate-700/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Mode Toggle */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Mode</label>
                            <div className="flex rounded-xl overflow-hidden border border-slate-600">
                                <button
                                    onClick={() => setMode('scale')}
                                    className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${mode === 'scale'
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    Scales
                                </button>
                                <button
                                    onClick={() => setMode('chord')}
                                    className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${mode === 'chord'
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    Chords
                                </button>
                            </div>
                        </div>

                        {/* Root Note */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Root Note</label>
                            <select
                                value={rootNote}
                                onChange={(e) => setRootNote(e.target.value)}
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                            >
                                {notes.map(note => (
                                    <option key={note} value={note}>{note}</option>
                                ))}
                            </select>
                        </div>

                        {/* Scale or Chord Type */}
                        {mode === 'scale' ? (
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Scale</label>
                                <select
                                    value={scaleType}
                                    onChange={(e) => setScaleType(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                >
                                    {Object.entries(scaleCategories).map(([category, scales]) => (
                                        <optgroup key={category} label={category}>
                                            {scales.map(scale => (
                                                <option key={scale.key} value={scale.key}>{scale.name}</option>
                                            ))}
                                        </optgroup>
                                    ))}
                                </select>
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Chord Type</label>
                                <select
                                    value={chordType}
                                    onChange={(e) => setChordType(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                >
                                    {Object.entries(chordCategories).map(([category, chords]) => (
                                        <optgroup key={category} label={category}>
                                            {chords.map(chord => (
                                                <option key={chord.key} value={chord.key}>
                                                    {chord.name} ({chord.symbol || 'maj'})
                                                </option>
                                            ))}
                                        </optgroup>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Play Button */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Audio</label>
                            <button
                                onClick={handlePlay}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white font-medium rounded-xl transition-colors"
                            >
                                <Play className="w-4 h-4" />
                                Play {mode === 'scale' ? 'Scale' : 'Chord'}
                            </button>
                        </div>
                    </div>

                    {/* Info Display */}
                    <div className="mt-4 pt-4 border-t border-slate-700/50">
                        <div className="flex flex-wrap items-center gap-6">
                            <div>
                                <span className="text-slate-500 text-sm">Current: </span>
                                <span className="text-white font-semibold">
                                    {rootNote} {mode === 'scale' ? currentScale?.name : currentChord?.name}
                                </span>
                            </div>
                            <div>
                                <span className="text-slate-500 text-sm">Notes: </span>
                                <span className="text-orange-400 font-mono">
                                    {currentNotes.join(' - ')}
                                </span>
                            </div>
                            {mode === 'scale' && currentScale?.description && (
                                <div className="text-slate-400 text-sm italic">
                                    {currentScale.description}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Settings Panel */}
                {settingsOpen && (
                    <div className="bg-slate-800/50 rounded-2xl p-6 mb-6 border border-slate-700/50 animate-in slide-in-from-top-2 duration-200">
                        <h3 className="text-lg font-semibold text-white mb-4">Display Settings</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {/* Tuning */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Tuning</label>
                                <select
                                    value={tuning}
                                    onChange={(e) => setTuning(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                >
                                    {Object.entries(TUNINGS).map(([key, t]) => (
                                        <option key={key} value={key}>{t.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Number of Frets */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Frets: {numFrets}</label>
                                <input
                                    type="range"
                                    min="12"
                                    max="24"
                                    value={numFrets}
                                    onChange={(e) => setNumFrets(parseInt(e.target.value))}
                                    className="w-full accent-orange-500"
                                />
                            </div>

                            {/* Timbre */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Sound</label>
                                <select
                                    value={timbre}
                                    onChange={(e) => setTimbre(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                >
                                    {timbres.map(t => (
                                        <option key={t.key} value={t.key}>{t.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Toggle Options */}
                            <div className="flex flex-col gap-2">
                                <label className="block text-sm font-medium text-slate-300">Display</label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={showNoteNames}
                                        onChange={(e) => setShowNoteNames(e.target.checked)}
                                        className="rounded border-slate-600 bg-slate-700 text-orange-500 focus:ring-orange-500"
                                    />
                                    <span className="text-sm text-slate-300">Note names</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={showIntervals}
                                        onChange={(e) => setShowIntervals(e.target.checked)}
                                        className="rounded border-slate-600 bg-slate-700 text-orange-500 focus:ring-orange-500"
                                    />
                                    <span className="text-sm text-slate-300">Intervals</span>
                                </label>
                            </div>

                            {/* Notation */}
                            <div className="flex flex-col gap-2">
                                <label className="block text-sm font-medium text-slate-300">Notation</label>
                                <div className="flex rounded-lg overflow-hidden border border-slate-600">
                                    <button
                                        onClick={() => setUseFlats(false)}
                                        className={`flex-1 px-3 py-1.5 text-xs font-medium transition-colors flex items-center justify-center gap-1 ${!useFlats ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-300'
                                            }`}
                                    >
                                        <Hash className="w-3 h-3" /> Sharps
                                    </button>
                                    <button
                                        onClick={() => setUseFlats(true)}
                                        className={`flex-1 px-3 py-1.5 text-xs font-medium transition-colors flex items-center justify-center gap-1 ${useFlats ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-300'
                                            }`}
                                    >
                                        <Minus className="w-3 h-3" /> Flats
                                    </button>
                                </div>
                            </div>

                            {/* Orientation */}
                            <div className="flex flex-col gap-2">
                                <label className="block text-sm font-medium text-slate-300">Orientation</label>
                                <button
                                    onClick={() => setLeftHanded(!leftHanded)}
                                    className={`flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${leftHanded
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    <FlipHorizontal className="w-4 h-4" />
                                    {leftHanded ? 'Left-handed' : 'Right-handed'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Fretboard */}
                <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
                    <Fretboard
                        tuning={tuning}
                        numFrets={numFrets}
                        rootNote={rootNote}
                        mode={mode}
                        scaleType={scaleType}
                        chordType={chordType}
                        useFlats={useFlats}
                        leftHanded={leftHanded}
                        showNoteNames={showNoteNames}
                        showIntervals={showIntervals}
                        timbre={timbre}
                    />
                </div>

                {/* Quick Reference */}
                <div className="mt-8 grid md:grid-cols-2 gap-6">
                    {/* Scale/Chord Patterns */}
                    <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Music className="w-5 h-5 text-orange-400" />
                            {mode === 'scale' ? 'Scale Patterns' : 'Chord Voicings'}
                        </h3>
                        <p className="text-slate-400 text-sm mb-4">
                            {mode === 'scale'
                                ? 'Click any note on the fretboard to hear it. The highlighted notes show all positions of the selected scale.'
                                : 'Click any note to hear it. Root notes are shown in orange, other chord tones in gray.'
                            }
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {currentNotes.map((note, idx) => (
                                <div
                                    key={idx}
                                    className={`px-3 py-1.5 rounded-lg text-sm font-medium ${idx === 0
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-slate-700 text-slate-300'
                                        }`}
                                >
                                    {note}
                                    {mode === 'scale' && <span className="text-xs ml-1 opacity-70">({idx + 1})</span>}
                                    {mode === 'chord' && currentChord && (
                                        <span className="text-xs ml-1 opacity-70">
                                            ({['R', '3', '5', '7', '9', '11', '13'][idx] || idx + 1})
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Volume2 className="w-5 h-5 text-orange-400" />
                            Tips
                        </h3>
                        <ul className="text-slate-400 text-sm space-y-2">
                            <li>• <strong className="text-slate-300">Click any fret</strong> to hear that note</li>
                            <li>• <strong className="text-slate-300">Orange dots</strong> mark the root note</li>
                            <li>• <strong className="text-slate-300">12th fret</strong> is the octave - patterns repeat</li>
                            <li>• Try different <strong className="text-slate-300">tunings</strong> to explore alternate voicings</li>
                            <li>• Toggle <strong className="text-slate-300">intervals</strong> to see scale degrees</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
