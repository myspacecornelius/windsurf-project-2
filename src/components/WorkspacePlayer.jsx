import {
    Pause,
    Play,
    Repeat,
    SkipBack,
    SkipForward,
    Volume2,
    VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as Tone from 'tone';

// Simple synth for chord playback
let synth = null;

function initAudio() {
    if (!synth) {
        synth = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: 'triangle' },
            envelope: {
                attack: 0.02,
                decay: 0.3,
                sustain: 0.4,
                release: 0.8,
            },
        }).toDestination();
        synth.volume.value = -6;
    }
    return synth;
}

export default function WorkspacePlayer({
    chords = [],
    bpm = 120,
    onBpmChange,
    onChordChange,
    activeChordIndex = -1,
}) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLooping, setIsLooping] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [volume, setVolume] = useState(80);
    const [isMuted, setIsMuted] = useState(false);

    const intervalRef = useRef(null);
    const currentIndexRef = useRef(0);

    // Sync ref with state
    useEffect(() => {
        currentIndexRef.current = currentIndex;
    }, [currentIndex]);

    // Notify parent of chord changes
    useEffect(() => {
        if (onChordChange) {
            onChordChange(currentIndex);
        }
    }, [currentIndex, onChordChange]);

    // Update volume
    useEffect(() => {
        if (synth) {
            synth.volume.value = isMuted ? -Infinity : (volume / 100) * 12 - 12;
        }
    }, [volume, isMuted]);

    // Play a single chord
    const playChord = useCallback((chord) => {
        if (!chord?.notes || chord.notes.length === 0) return;

        const s = initAudio();
        const duration = 60 / bpm;

        // Ensure AudioContext is running
        if (Tone.context.state !== 'running') {
            Tone.context.resume();
        }

        s.triggerAttackRelease(chord.notes, duration * 0.9);
    }, [bpm]);

    // Stop playback
    const stop = useCallback(() => {
        setIsPlaying(false);
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    // Start playback
    const play = useCallback(async () => {
        if (chords.length === 0) return;

        // Resume AudioContext on user gesture
        await Tone.start();
        initAudio();

        setIsPlaying(true);

        // Play first chord immediately
        playChord(chords[currentIndexRef.current]);

        // Set up interval for subsequent chords
        const intervalMs = (60 / bpm) * 1000;
        intervalRef.current = setInterval(() => {
            let nextIndex = currentIndexRef.current + 1;

            if (nextIndex >= chords.length) {
                if (isLooping) {
                    nextIndex = 0;
                } else {
                    stop();
                    return;
                }
            }

            setCurrentIndex(nextIndex);
            playChord(chords[nextIndex]);
        }, intervalMs);
    }, [chords, bpm, isLooping, playChord, stop]);

    // Toggle play/pause
    const togglePlay = useCallback(() => {
        if (isPlaying) {
            stop();
        } else {
            play();
        }
    }, [isPlaying, play, stop]);

    // Skip to previous chord
    const skipBack = useCallback(() => {
        const newIndex = currentIndex > 0 ? currentIndex - 1 : chords.length - 1;
        setCurrentIndex(newIndex);
        if (isPlaying) {
            playChord(chords[newIndex]);
        }
    }, [currentIndex, chords, isPlaying, playChord]);

    // Skip to next chord
    const skipForward = useCallback(() => {
        const newIndex = currentIndex < chords.length - 1 ? currentIndex + 1 : 0;
        setCurrentIndex(newIndex);
        if (isPlaying) {
            playChord(chords[newIndex]);
        }
    }, [currentIndex, chords, isPlaying, playChord]);

    // Reset when chords change
    useEffect(() => {
        stop();
        setCurrentIndex(0);
    }, [chords, stop]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    if (chords.length === 0) {
        return (
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 text-center">
                <p className="text-slate-400">Generate a progression to start playing</p>
            </div>
        );
    }

    return (
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            {/* Progress indicator */}
            <div className="flex gap-1 mb-4">
                {chords.map((chord, idx) => (
                    <button
                        key={idx}
                        onClick={() => {
                            setCurrentIndex(idx);
                            if (isPlaying) playChord(chords[idx]);
                        }}
                        className={`flex-1 h-2 rounded-full transition-all ${idx === currentIndex
                                ? 'bg-orange-500'
                                : idx < currentIndex
                                    ? 'bg-orange-500/40'
                                    : 'bg-slate-600'
                            }`}
                    />
                ))}
            </div>

            {/* Current chord display */}
            <div className="text-center mb-4">
                <p className="text-3xl font-bold text-white">
                    {chords[currentIndex]?.name || '—'}
                </p>
                <p className="text-sm text-slate-400">
                    {chords[currentIndex]?.romanNumeral || ''}
                </p>
            </div>

            {/* Playback controls */}
            <div className="flex items-center justify-center gap-2 mb-4">
                <button
                    onClick={skipBack}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                >
                    <SkipBack className="w-5 h-5" />
                </button>

                <button
                    onClick={togglePlay}
                    className={`p-4 rounded-full transition-all ${isPlaying
                            ? 'bg-orange-500 text-white hover:bg-orange-600'
                            : 'bg-slate-700 text-white hover:bg-slate-600'
                        }`}
                >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                </button>

                <button
                    onClick={skipForward}
                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                >
                    <SkipForward className="w-5 h-5" />
                </button>
            </div>

            {/* Secondary controls */}
            <div className="flex items-center justify-between">
                {/* Loop toggle */}
                <button
                    onClick={() => setIsLooping(!isLooping)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${isLooping
                            ? 'bg-orange-500/20 text-orange-400'
                            : 'text-slate-400 hover:text-white hover:bg-slate-700'
                        }`}
                >
                    <Repeat className="w-4 h-4" />
                    Loop
                </button>

                {/* BPM control */}
                <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-400">BPM</span>
                    <input
                        type="number"
                        min="40"
                        max="240"
                        value={bpm}
                        onChange={(e) => onBpmChange?.(parseInt(e.target.value) || 120)}
                        className="w-16 bg-slate-700 border border-slate-600 rounded-lg px-2 py-1 text-sm text-white text-center focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>

                {/* Volume control */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setIsMuted(!isMuted)}
                        className="p-1.5 text-slate-400 hover:text-white transition-colors"
                    >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={isMuted ? 0 : volume}
                        onChange={(e) => {
                            setVolume(parseInt(e.target.value));
                            setIsMuted(false);
                        }}
                        className="w-20 accent-orange-500"
                    />
                </div>
            </div>
        </div>
    );
}
