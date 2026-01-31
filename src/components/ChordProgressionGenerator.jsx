import { Download, Music, Play, RotateCcw, Sparkles, Square, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { keys } from '../data/chordData';
import { initAudio, playProgression, stopPlayback } from '../utils/audioPlayer';
import { exportToMidi } from '../utils/midiExport';
import { generateProgression, getKeyDisplayName } from '../utils/progressionGenerator';
import GuitarTabDisplay from './GuitarTabDisplay';

export default function ChordProgressionGenerator() {
    // Form state
    const [keyLetter, setKeyLetter] = useState('C');
    const [keyType, setKeyType] = useState('major');
    const [numChords, setNumChords] = useState(4);
    const [makeItPop, setMakeItPop] = useState(true);
    const [includeVariations, setIncludeVariations] = useState(false);

    // Progression state
    const [progression, setProgression] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLooping, setIsLooping] = useState(false);
    const [activeChordIndex, setActiveChordIndex] = useState(-1);
    const [audioInitialized, setAudioInitialized] = useState(false);

    const stopSignal = useRef({ current: false });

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

    // Initialize audio on first interaction
    const ensureAudioInit = async () => {
        if (!audioInitialized) {
            const success = await initAudio();
            setAudioInitialized(success);
            return success;
        }
        return true;
    };

    // Play progression
    const handlePlay = async () => {
        if (progression.length === 0) return;

        const audioReady = await ensureAudioInit();
        if (!audioReady) {
            alert('Could not initialize audio. Please check if your device is on silent mode.');
            return;
        }

        stopSignal.current = { current: false };
        setIsPlaying(true);

        await playProgression(progression, {
            tempo: 80,
            duration: '2n',
            loop: isLooping,
            stopSignal: stopSignal.current,
            onChordPlay: (index) => {
                setActiveChordIndex(index);
                if (index === -1) {
                    setIsPlaying(false);
                }
            }
        });

        setIsPlaying(false);
        setActiveChordIndex(-1);
    };

    // Stop playback
    const handleStop = () => {
        stopSignal.current.current = true;
        stopPlayback();
        setIsPlaying(false);
        setActiveChordIndex(-1);
    };

    // Toggle loop
    const handleToggleLoop = () => {
        setIsLooping(!isLooping);
    };

    // Export to MIDI
    const handleExportMidi = () => {
        if (progression.length === 0) return;

        const keyName = getKeyDisplayName(keyLetter, keyType).replace(' ', '-');
        exportToMidi(progression, {
            filename: `progression-${keyName}`
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                {/* Header */}
                <header className="text-center mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
                            <Music className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                            Harmonica.io
                        </h1>
                    </div>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Generate inspiring chord progressions with our intelligent music theory engine.
                        Perfect for songwriters, producers, and music learners.
                    </p>
                </header>

                {/* Controls Panel */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-6 md:p-8 mb-8 border border-slate-700/50">
                    <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                        Generator Settings
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Key Selection */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Key
                            </label>
                            <select
                                value={keyLetter}
                                onChange={(e) => setKeyLetter(e.target.value)}
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                            >
                                {keys.map((key) => (
                                    <option key={key} value={key}>{key}</option>
                                ))}
                            </select>
                        </div>

                        {/* Mode Selection */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Mode
                            </label>
                            <select
                                value={keyType}
                                onChange={(e) => setKeyType(e.target.value)}
                                className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                            >
                                <option value="major">Major</option>
                                <option value="minor">Minor</option>
                            </select>
                        </div>

                        {/* Number of Chords */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Number of Chords: {numChords}
                            </label>
                            <input
                                type="range"
                                min="1"
                                max="8"
                                value={numChords}
                                onChange={(e) => setNumChords(parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                            />
                            <div className="flex justify-between text-xs text-slate-500 mt-1">
                                <span>1</span>
                                <span>8</span>
                            </div>
                        </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="flex flex-wrap gap-6 mt-6">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative">
                                <input
                                    type="checkbox"
                                    checked={makeItPop}
                                    onChange={(e) => setMakeItPop(e.target.checked)}
                                    className="sr-only peer"
                                />
                                <div className="w-6 h-6 bg-slate-700 border-2 border-slate-600 rounded-lg peer-checked:bg-purple-500 peer-checked:border-purple-500 transition-all">
                                    {makeItPop && (
                                        <svg className="w-full h-full text-white p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </div>
                            </div>
                            <span className="text-slate-300 group-hover:text-white transition-colors">
                                Make it Pop! <span className="text-slate-500 text-sm">(Use popular patterns)</span>
                            </span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative">
                                <input
                                    type="checkbox"
                                    checked={includeVariations}
                                    onChange={(e) => setIncludeVariations(e.target.checked)}
                                    className="sr-only peer"
                                />
                                <div className="w-6 h-6 bg-slate-700 border-2 border-slate-600 rounded-lg peer-checked:bg-purple-500 peer-checked:border-purple-500 transition-all">
                                    {includeVariations && (
                                        <svg className="w-full h-full text-white p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </div>
                            </div>
                            <span className="text-slate-300 group-hover:text-white transition-colors">
                                Include Variations <span className="text-slate-500 text-sm">(7ths, 9ths, sus chords)</span>
                            </span>
                        </label>
                    </div>

                    {/* Generate Button */}
                    <div className="mt-8">
                        <button
                            onClick={handleGenerate}
                            className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            <Sparkles className="w-5 h-5" />
                            Generate Progression
                        </button>
                    </div>
                </div>

                {/* Guitar Tab Display - Shows after progression is generated */}
                <GuitarTabDisplay progression={progression} />

                {/* Progression Display */}
                {progression.length > 0 && (
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-slate-700/50">
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                            <h2 className="text-xl font-semibold text-white">
                                {getKeyDisplayName(keyLetter, keyType)} Progression
                            </h2>

                            {/* Playback Controls */}
                            <div className="flex items-center gap-3">
                                {!isPlaying ? (
                                    <button
                                        onClick={handlePlay}
                                        className="p-3 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-colors shadow-lg shadow-green-500/25"
                                        title="Play"
                                    >
                                        <Play className="w-5 h-5" />
                                    </button>
                                ) : (
                                    <button
                                        onClick={handleStop}
                                        className="p-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors shadow-lg shadow-red-500/25"
                                        title="Stop"
                                    >
                                        <Square className="w-5 h-5" />
                                    </button>
                                )}

                                <button
                                    onClick={handleToggleLoop}
                                    className={`p-3 rounded-xl transition-colors ${isLooping
                                        ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                    title={isLooping ? 'Loop On' : 'Loop Off'}
                                >
                                    <RotateCcw className="w-5 h-5" />
                                </button>

                                <button
                                    onClick={handleExportMidi}
                                    className="p-3 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-xl transition-colors"
                                    title="Export MIDI"
                                >
                                    <Download className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Chord Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {progression.map((chord, index) => (
                                <div
                                    key={index}
                                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${activeChordIndex === index
                                        ? 'bg-purple-500/20 border-purple-500 scale-105 shadow-lg shadow-purple-500/25'
                                        : 'bg-slate-700/30 border-slate-600/50 hover:border-slate-500'
                                        }`}
                                >
                                    {/* Chord Number */}
                                    <div className="absolute top-3 left-3 w-6 h-6 bg-slate-600/50 rounded-full flex items-center justify-center text-xs text-slate-400">
                                        {index + 1}
                                    </div>

                                    {/* Playing Indicator */}
                                    {activeChordIndex === index && (
                                        <div className="absolute top-3 right-3">
                                            <Volume2 className="w-5 h-5 text-purple-400 animate-pulse" />
                                        </div>
                                    )}

                                    {/* Chord Name */}
                                    <div className="text-center mt-4">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                                            {chord.chord}
                                        </h3>
                                        <p className="text-purple-400 font-medium text-lg">
                                            {chord.romanNumeral}
                                        </p>
                                    </div>

                                    {/* Notes */}
                                    <div className="mt-4 pt-4 border-t border-slate-600/50">
                                        <p className="text-xs text-slate-500 mb-1">Notes</p>
                                        <p className="text-sm text-slate-300 font-mono">
                                            {chord.notes.map(n => n.replace(/[0-9]/g, '')).join(' - ')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Audio Status */}
                        {!audioInitialized && (
                            <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center gap-3">
                                <VolumeX className="w-5 h-5 text-amber-400" />
                                <p className="text-amber-200 text-sm">
                                    Click Play to initialize audio. If you don't hear sound, check that your device is not on silent mode.
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Info Section */}
                <div className="mt-12 grid md:grid-cols-2 gap-8">
                    <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
                        <h3 className="text-lg font-semibold text-white mb-3">What is a Chord Progression?</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            A chord progression is a series of musical chords played in sequence. These sequences form
                            the harmonic foundation of most Western music, dictating the mood, structure, and emotional
                            journey of a song.
                        </p>
                    </div>

                    <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
                        <h3 className="text-lg font-semibold text-white mb-3">Why Use This Generator?</h3>
                        <ul className="text-slate-400 text-sm space-y-2">
                            <li>• <strong className="text-slate-300">Spark Inspiration</strong> — Break through creative blocks</li>
                            <li>• <strong className="text-slate-300">Learn Theory</strong> — Experiment with keys and modes</li>
                            <li>• <strong className="text-slate-300">Speed Up Workflow</strong> — Quickly prototype ideas</li>
                            <li>• <strong className="text-slate-300">Export to DAW</strong> — Download as MIDI file</li>
                        </ul>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-16 text-center text-slate-500 text-sm">
                    <p>Harmonica.io — Your creative music companion</p>
                </footer>
            </div>
        </div>
    );
}
