import {
    BookmarkPlus,
    ChevronDown,
    Download,
    Guitar,
    Layers,
    Music,
    RefreshCw,
    Save,
    Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Fretboard from '../components/Fretboard';
import GuitarTabDisplay from '../components/GuitarTabDisplay';
import WorkspacePlayer from '../components/WorkspacePlayer';
import { saveProgression } from '../lib/storage';
import { exportToMidi } from '../utils/midiExport';
import { generateProgression } from '../utils/progressionGenerator';

export default function WorkspacePage() {
    // Generator settings
    const [keyLetter, setKeyLetter] = useState('C');
    const [keyType, setKeyType] = useState('major');
    const [numChords, setNumChords] = useState(4);
    const [makeItPop, setMakeItPop] = useState(true);
    const [includeVariations, setIncludeVariations] = useState(false);

    // Progression state
    const [progression, setProgression] = useState([]);
    const [bpm, setBpm] = useState(120);
    const [activeChordIndex, setActiveChordIndex] = useState(-1);

    // UI state
    const [showGenerator, setShowGenerator] = useState(true);
    const [showTabs, setShowTabs] = useState(true);
    const [showFretboard, setShowFretboard] = useState(true);
    const [saveModalOpen, setSaveModalOpen] = useState(false);
    const [saveName, setSaveName] = useState('');
    const [saveTags, setSaveTags] = useState('');
    const [saveSuccess, setSaveSuccess] = useState(false);

    const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

    // Generate new progression
    const handleGenerate = useCallback(() => {
        const newProgression = generateProgression({
            keyLetter,
            keyType,
            numChords,
            makeItPop,
            includeVariations
        });
        setProgression(newProgression);
        setActiveChordIndex(-1);
    }, [keyLetter, keyType, numChords, makeItPop, includeVariations]);

    // Generate on mount
    useEffect(() => {
        handleGenerate();
    }, []);

    // Get current chord's notes for fretboard highlighting
    const currentChordNotes = useMemo(() => {
        if (activeChordIndex < 0 || activeChordIndex >= progression.length) {
            return [];
        }
        const chord = progression[activeChordIndex];
        if (!chord?.notes) return [];
        // Extract just the note names without octave numbers
        return chord.notes.map(n => n.replace(/[0-9]/g, ''));
    }, [activeChordIndex, progression]);

    // Handle save
    const handleSave = () => {
        if (!saveName.trim()) return;

        const tags = saveTags.split(',').map(t => t.trim()).filter(Boolean);

        saveProgression({
            name: saveName,
            key: keyLetter,
            mode: keyType,
            chords: progression,
            bpm,
            tags,
        });

        setSaveSuccess(true);
        setTimeout(() => {
            setSaveModalOpen(false);
            setSaveSuccess(false);
            setSaveName('');
            setSaveTags('');
        }, 1500);
    };

    // Handle MIDI export
    const handleExportMidi = () => {
        if (progression.length === 0) return;
        exportToMidi(progression, bpm, `${keyLetter}_${keyType}_progression`);
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-6 max-w-7xl">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                            <Layers className="w-7 h-7 text-orange-400" />
                            Workspace
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">
                            Generate, visualize, and practice chord progressions
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setSaveModalOpen(true)}
                            disabled={progression.length === 0}
                            className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium rounded-xl transition-colors"
                        >
                            <Save className="w-4 h-4" />
                            Save
                        </button>
                        <button
                            onClick={handleExportMidi}
                            disabled={progression.length === 0}
                            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-xl transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            MIDI
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column: Generator + Player */}
                    <div className="lg:col-span-1 space-y-4">
                        {/* Generator Panel */}
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
                            <button
                                onClick={() => setShowGenerator(!showGenerator)}
                                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-700/30 transition-colors"
                            >
                                <span className="font-semibold text-white flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-orange-400" />
                                    Generator
                                </span>
                                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showGenerator ? 'rotate-180' : ''}`} />
                            </button>

                            {showGenerator && (
                                <div className="p-4 pt-0 space-y-4">
                                    {/* Key Selection */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Key</label>
                                            <select
                                                value={keyLetter}
                                                onChange={(e) => setKeyLetter(e.target.value)}
                                                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            >
                                                {keys.map(k => <option key={k} value={k}>{k}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-slate-400 mb-1.5">Mode</label>
                                            <select
                                                value={keyType}
                                                onChange={(e) => setKeyType(e.target.value)}
                                                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                            >
                                                <option value="major">Major</option>
                                                <option value="minor">Minor</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Chord Count */}
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1.5">
                                            Chords: {numChords}
                                        </label>
                                        <input
                                            type="range"
                                            min="2"
                                            max="8"
                                            value={numChords}
                                            onChange={(e) => setNumChords(parseInt(e.target.value))}
                                            className="w-full accent-orange-500"
                                        />
                                    </div>

                                    {/* Options */}
                                    <div className="flex flex-col gap-2">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={makeItPop}
                                                onChange={(e) => setMakeItPop(e.target.checked)}
                                                className="rounded border-slate-600 bg-slate-700 text-orange-500 focus:ring-orange-500"
                                            />
                                            <span className="text-sm text-slate-300">Make it Pop!</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={includeVariations}
                                                onChange={(e) => setIncludeVariations(e.target.checked)}
                                                className="rounded border-slate-600 bg-slate-700 text-orange-500 focus:ring-orange-500"
                                            />
                                            <span className="text-sm text-slate-300">Include Variations</span>
                                        </label>
                                    </div>

                                    {/* Generate Button */}
                                    <button
                                        onClick={handleGenerate}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-medium rounded-xl transition-all"
                                    >
                                        <RefreshCw className="w-4 h-4" />
                                        Generate
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Player */}
                        <WorkspacePlayer
                            chords={progression}
                            bpm={bpm}
                            onBpmChange={setBpm}
                            onChordChange={setActiveChordIndex}
                            activeChordIndex={activeChordIndex}
                        />

                        {/* Quick Links */}
                        <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
                            <p className="text-xs text-slate-500 mb-2">Quick Links</p>
                            <div className="flex flex-wrap gap-2">
                                <Link
                                    to="/library"
                                    className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
                                >
                                    My Library →
                                </Link>
                                <Link
                                    to="/practice-session"
                                    className="text-sm text-orange-400 hover:text-orange-300 transition-colors"
                                >
                                    Practice Mode →
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visualizations */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* Chord Cards */}
                        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                            <h3 className="text-sm font-medium text-slate-400 mb-3">Progression</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {progression.map((chord, idx) => (
                                    <div
                                        key={idx}
                                        className={`p-3 rounded-xl border-2 transition-all ${idx === activeChordIndex
                                            ? 'border-orange-500 bg-orange-500/10'
                                            : 'border-slate-700 bg-slate-800/50'
                                            }`}
                                    >
                                        <p className="text-lg font-bold text-white">{chord.name}</p>
                                        <p className="text-xs text-slate-400">{chord.romanNumeral}</p>
                                        <p className="text-xs text-slate-500 mt-1 font-mono">
                                            {chord.notes?.map(n => n.replace(/[0-9]/g, '')).join(' ')}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Guitar Tabs */}
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
                            <button
                                onClick={() => setShowTabs(!showTabs)}
                                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-700/30 transition-colors"
                            >
                                <span className="font-semibold text-white flex items-center gap-2">
                                    <Music className="w-4 h-4 text-orange-400" />
                                    Guitar Tabs
                                </span>
                                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showTabs ? 'rotate-180' : ''}`} />
                            </button>

                            {showTabs && (
                                <div className="p-4 pt-0">
                                    <GuitarTabDisplay
                                        chords={progression.map(c => c.name)}
                                        activeChordIndex={activeChordIndex}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Fretboard */}
                        <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
                            <button
                                onClick={() => setShowFretboard(!showFretboard)}
                                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-700/30 transition-colors"
                            >
                                <span className="font-semibold text-white flex items-center gap-2">
                                    <Guitar className="w-4 h-4 text-orange-400" />
                                    Fretboard View
                                    {activeChordIndex >= 0 && (
                                        <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full">
                                            {progression[activeChordIndex]?.name}
                                        </span>
                                    )}
                                </span>
                                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showFretboard ? 'rotate-180' : ''}`} />
                            </button>

                            {showFretboard && (
                                <div className="p-4 pt-0">
                                    <Fretboard
                                        tuning="standard"
                                        numFrets={12}
                                        rootNote={keyLetter}
                                        mode="notes"
                                        highlightedNotes={currentChordNotes}
                                        showNoteNames={true}
                                        showIntervals={false}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Save Modal */}
            {saveModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-slate-700">
                        {saveSuccess ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <BookmarkPlus className="w-8 h-8 text-green-400" />
                                </div>
                                <p className="text-xl font-semibold text-white">Saved!</p>
                                <p className="text-slate-400 text-sm mt-1">Added to your library</p>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-xl font-semibold text-white mb-4">Save Progression</h3>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
                                        <input
                                            type="text"
                                            value={saveName}
                                            onChange={(e) => setSaveName(e.target.value)}
                                            placeholder="My awesome progression"
                                            className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Tags (comma separated)</label>
                                        <input
                                            type="text"
                                            value={saveTags}
                                            onChange={(e) => setSaveTags(e.target.value)}
                                            placeholder="rock, upbeat, verse"
                                            className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        />
                                    </div>

                                    <div className="bg-slate-700/30 rounded-xl p-3">
                                        <p className="text-xs text-slate-400 mb-1">Preview</p>
                                        <p className="text-sm text-white">
                                            {keyLetter} {keyType} • {progression.length} chords • {bpm} BPM
                                        </p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {progression.map(c => c.name).join(' → ')}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-6">
                                    <button
                                        onClick={() => setSaveModalOpen(false)}
                                        className="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        disabled={!saveName.trim()}
                                        className="flex-1 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium rounded-xl transition-colors"
                                    >
                                        Save
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
