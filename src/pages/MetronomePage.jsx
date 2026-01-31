import { Minus, Pause, Play, Plus, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as Tone from 'tone';

// Time signature presets
const TIME_SIGNATURES = [
    { beats: 2, noteValue: 4, name: '2/4' },
    { beats: 3, noteValue: 4, name: '3/4' },
    { beats: 4, noteValue: 4, name: '4/4' },
    { beats: 5, noteValue: 4, name: '5/4' },
    { beats: 6, noteValue: 8, name: '6/8' },
    { beats: 7, noteValue: 8, name: '7/8' },
    { beats: 9, noteValue: 8, name: '9/8' },
    { beats: 12, noteValue: 8, name: '12/8' },
];

// Tempo presets
const TEMPO_PRESETS = [
    { name: 'Largo', bpm: 50 },
    { name: 'Adagio', bpm: 70 },
    { name: 'Andante', bpm: 90 },
    { name: 'Moderato', bpm: 110 },
    { name: 'Allegro', bpm: 130 },
    { name: 'Vivace', bpm: 160 },
    { name: 'Presto', bpm: 180 },
];

export default function MetronomePage() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [bpm, setBpm] = useState(120);
    const [timeSignature, setTimeSignature] = useState(TIME_SIGNATURES[2]); // 4/4
    const [currentBeat, setCurrentBeat] = useState(0);
    const [volume, setVolume] = useState(0.8);
    const [isMuted, setIsMuted] = useState(false);
    const [accentFirst, setAccentFirst] = useState(true);
    const [subdivide, setSubdivide] = useState(1); // 1 = no subdivision, 2 = eighth notes, etc.

    const synthRef = useRef(null);
    const accentSynthRef = useRef(null);
    const intervalRef = useRef(null);
    const audioInitialized = useRef(false);

    // Initialize audio
    const initAudio = useCallback(async () => {
        if (audioInitialized.current) return;

        await Tone.start();

        // Main click sound
        synthRef.current = new Tone.MembraneSynth({
            pitchDecay: 0.008,
            octaves: 2,
            envelope: { attack: 0.001, decay: 0.1, sustain: 0, release: 0.1 }
        }).toDestination();

        // Accent sound (higher pitch)
        accentSynthRef.current = new Tone.MembraneSynth({
            pitchDecay: 0.008,
            octaves: 3,
            envelope: { attack: 0.001, decay: 0.15, sustain: 0, release: 0.1 }
        }).toDestination();

        audioInitialized.current = true;
    }, []);

    // Play click sound
    const playClick = useCallback((isAccent = false) => {
        if (isMuted || !audioInitialized.current) return;

        const synth = isAccent ? accentSynthRef.current : synthRef.current;
        const note = isAccent ? 'C3' : 'C2';
        const vol = isMuted ? 0 : volume;

        if (synth) {
            synth.volume.value = Tone.gainToDb(vol);
            synth.triggerAttackRelease(note, '16n');
        }
    }, [isMuted, volume]);

    // Start/stop metronome
    const togglePlay = useCallback(async () => {
        if (!audioInitialized.current) {
            await initAudio();
        }

        if (isPlaying) {
            // Stop
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
            setIsPlaying(false);
            setCurrentBeat(0);
        } else {
            // Start
            setIsPlaying(true);
            setCurrentBeat(0);

            const msPerBeat = (60 / bpm) * 1000 / subdivide;
            let beat = 0;

            // Play first beat immediately
            playClick(accentFirst);
            setCurrentBeat(1);
            beat = 1;

            intervalRef.current = setInterval(() => {
                beat = (beat % (timeSignature.beats * subdivide)) + 1;
                const isMainBeat = beat % subdivide === 1 || subdivide === 1;
                const isFirstBeat = beat === 1;

                if (isMainBeat) {
                    playClick(accentFirst && isFirstBeat);
                    setCurrentBeat(Math.ceil(beat / subdivide));
                } else {
                    // Subdivision click (quieter)
                    if (synthRef.current && !isMuted) {
                        synthRef.current.volume.value = Tone.gainToDb(volume * 0.5);
                        synthRef.current.triggerAttackRelease('C1', '32n');
                    }
                }
            }, msPerBeat);
        }
    }, [isPlaying, bpm, timeSignature, accentFirst, subdivide, playClick, initAudio, isMuted, volume]);

    // Update interval when settings change while playing
    useEffect(() => {
        if (isPlaying && intervalRef.current) {
            clearInterval(intervalRef.current);

            const msPerBeat = (60 / bpm) * 1000 / subdivide;
            let beat = currentBeat * subdivide;

            intervalRef.current = setInterval(() => {
                beat = (beat % (timeSignature.beats * subdivide)) + 1;
                const isMainBeat = beat % subdivide === 1 || subdivide === 1;
                const isFirstBeat = beat === 1;

                if (isMainBeat) {
                    playClick(accentFirst && isFirstBeat);
                    setCurrentBeat(Math.ceil(beat / subdivide));
                } else if (synthRef.current && !isMuted) {
                    synthRef.current.volume.value = Tone.gainToDb(volume * 0.5);
                    synthRef.current.triggerAttackRelease('C1', '32n');
                }
            }, msPerBeat);
        }
    }, [bpm, timeSignature, accentFirst, subdivide]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    // Tempo adjustment
    const adjustTempo = (delta) => {
        setBpm(prev => Math.max(20, Math.min(300, prev + delta)));
    };

    // Tap tempo
    const tapTimesRef = useRef([]);
    const handleTapTempo = () => {
        const now = Date.now();
        tapTimesRef.current.push(now);

        // Keep only last 4 taps
        if (tapTimesRef.current.length > 4) {
            tapTimesRef.current.shift();
        }

        // Calculate average BPM from taps
        if (tapTimesRef.current.length >= 2) {
            const intervals = [];
            for (let i = 1; i < tapTimesRef.current.length; i++) {
                intervals.push(tapTimesRef.current[i] - tapTimesRef.current[i - 1]);
            }
            const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
            const newBpm = Math.round(60000 / avgInterval);
            if (newBpm >= 20 && newBpm <= 300) {
                setBpm(newBpm);
            }
        }

        // Clear taps after 2 seconds of inactivity
        setTimeout(() => {
            if (Date.now() - tapTimesRef.current[tapTimesRef.current.length - 1] > 2000) {
                tapTimesRef.current = [];
            }
        }, 2100);
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-8 max-w-2xl">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Metronome</h1>
                    <p className="text-slate-400">Keep perfect time with precision</p>
                </div>

                {/* Main Display */}
                <div className="bg-slate-800/50 rounded-3xl p-8 border border-slate-700/50 mb-6">
                    {/* BPM Display */}
                    <div className="text-center mb-8">
                        <div className="text-7xl font-bold text-white mb-2 font-mono">
                            {bpm}
                        </div>
                        <div className="text-slate-400 text-lg">BPM</div>
                    </div>

                    {/* Beat Indicators */}
                    <div className="flex justify-center gap-3 mb-8">
                        {Array.from({ length: timeSignature.beats }, (_, i) => (
                            <div
                                key={i}
                                className={`w-8 h-8 rounded-full transition-all duration-100 ${currentBeat === i + 1
                                        ? i === 0 && accentFirst
                                            ? 'bg-orange-500 scale-125 shadow-lg shadow-orange-500/50'
                                            : 'bg-green-500 scale-110 shadow-lg shadow-green-500/50'
                                        : 'bg-slate-700'
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Play/Pause Button */}
                    <div className="flex justify-center mb-8">
                        <button
                            onClick={togglePlay}
                            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${isPlaying
                                    ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30'
                                    : 'bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30'
                                }`}
                        >
                            {isPlaying ? (
                                <Pause className="w-10 h-10 text-white" />
                            ) : (
                                <Play className="w-10 h-10 text-white ml-1" />
                            )}
                        </button>
                    </div>

                    {/* Tempo Controls */}
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <button
                            onClick={() => adjustTempo(-5)}
                            className="p-3 bg-slate-700 hover:bg-slate-600 rounded-xl transition-colors"
                        >
                            <Minus className="w-5 h-5 text-white" />
                        </button>

                        <input
                            type="range"
                            min="20"
                            max="300"
                            value={bpm}
                            onChange={(e) => setBpm(parseInt(e.target.value))}
                            className="w-48 accent-orange-500"
                        />

                        <button
                            onClick={() => adjustTempo(5)}
                            className="p-3 bg-slate-700 hover:bg-slate-600 rounded-xl transition-colors"
                        >
                            <Plus className="w-5 h-5 text-white" />
                        </button>
                    </div>

                    {/* Tap Tempo */}
                    <div className="flex justify-center">
                        <button
                            onClick={handleTapTempo}
                            className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl transition-colors"
                        >
                            Tap Tempo
                        </button>
                    </div>
                </div>

                {/* Settings */}
                <div className="grid md:grid-cols-2 gap-4">
                    {/* Time Signature */}
                    <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50">
                        <label className="block text-sm font-medium text-slate-300 mb-3">Time Signature</label>
                        <div className="grid grid-cols-4 gap-2">
                            {TIME_SIGNATURES.map((ts) => (
                                <button
                                    key={ts.name}
                                    onClick={() => setTimeSignature(ts)}
                                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${timeSignature.name === ts.name
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    {ts.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tempo Presets */}
                    <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50">
                        <label className="block text-sm font-medium text-slate-300 mb-3">Tempo Presets</label>
                        <div className="grid grid-cols-4 gap-2">
                            {TEMPO_PRESETS.map((preset) => (
                                <button
                                    key={preset.name}
                                    onClick={() => setBpm(preset.bpm)}
                                    className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors ${bpm === preset.bpm
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                    title={`${preset.bpm} BPM`}
                                >
                                    {preset.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Accent & Subdivision */}
                    <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50">
                        <label className="block text-sm font-medium text-slate-300 mb-3">Options</label>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={accentFirst}
                                    onChange={(e) => setAccentFirst(e.target.checked)}
                                    className="rounded border-slate-600 bg-slate-700 text-orange-500 focus:ring-orange-500"
                                />
                                <span className="text-sm text-slate-300">Accent first beat</span>
                            </label>

                            <div>
                                <span className="text-sm text-slate-400 mb-2 block">Subdivision</span>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4].map((sub) => (
                                        <button
                                            key={sub}
                                            onClick={() => setSubdivide(sub)}
                                            className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${subdivide === sub
                                                    ? 'bg-orange-500 text-white'
                                                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                                }`}
                                        >
                                            {sub === 1 ? 'Off' : `÷${sub}`}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Volume */}
                    <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700/50">
                        <label className="block text-sm font-medium text-slate-300 mb-3">Volume</label>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className={`p-2 rounded-lg transition-colors ${isMuted ? 'bg-red-500/20 text-red-400' : 'bg-slate-700 text-slate-300'
                                    }`}
                            >
                                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                            </button>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                value={volume}
                                onChange={(e) => setVolume(parseFloat(e.target.value))}
                                disabled={isMuted}
                                className="flex-1 accent-orange-500 disabled:opacity-50"
                            />
                            <span className="text-sm text-slate-400 w-12 text-right">
                                {Math.round(volume * 100)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
