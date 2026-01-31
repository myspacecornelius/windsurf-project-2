import {
    ChevronLeft,
    ChevronRight,
    Guitar,
    Pause,
    Play,
    Repeat,
    Settings2,
    Volume2,
    VolumeX,
    Zap,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Tone from 'tone';
import Fretboard from '../components/Fretboard';
import { getAllProgressions } from '../lib/storage';

let synth = null;
let metronomeHigh = null;
let metronomeLow = null;

function initAudio() {
    if (!synth) {
        synth = new Tone.PolySynth(Tone.Synth, {
            oscillator: { type: 'triangle' },
            envelope: { attack: 0.02, decay: 0.3, sustain: 0.4, release: 0.8 },
        }).toDestination();
        synth.volume.value = -6;
    }
    if (!metronomeHigh) {
        metronomeHigh = new Tone.MembraneSynth({
            pitchDecay: 0.008, octaves: 2,
            envelope: { attack: 0.001, decay: 0.3, sustain: 0, release: 0.1 },
        }).toDestination();
        metronomeHigh.volume.value = -10;
    }
    if (!metronomeLow) {
        metronomeLow = new Tone.MembraneSynth({
            pitchDecay: 0.008, octaves: 2,
            envelope: { attack: 0.001, decay: 0.2, sustain: 0, release: 0.1 },
        }).toDestination();
        metronomeLow.volume.value = -12;
    }
}

export default function PracticeSessionPage() {
    const [progressions, setProgressions] = useState([]);
    const [selectedProgression, setSelectedProgression] = useState(null);
    const [bpm, setBpm] = useState(80);
    const [loopStart, setLoopStart] = useState(0);
    const [loopEnd, setLoopEnd] = useState(3);
    const [metronomeEnabled, setMetronomeEnabled] = useState(true);
    const [countIn, setCountIn] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentChordIndex, setCurrentChordIndex] = useState(0);
    const [currentBeat, setCurrentBeat] = useState(0);
    const [beatsPerChord, setBeatsPerChord] = useState(4);
    const [volume, setVolume] = useState(80);
    const [isMuted, setIsMuted] = useState(false);
    const [isCountingIn, setIsCountingIn] = useState(false);
    const [countInBeat, setCountInBeat] = useState(0);

    const intervalRef = useRef(null);
    const stateRef = useRef({ currentChordIndex: 0, currentBeat: 0, isCountingIn: false, countInBeat: 0 });

    useEffect(() => {
        const progs = getAllProgressions();
        setProgressions(progs);
        const loaded = sessionStorage.getItem('practice_load');
        if (loaded) {
            const prog = JSON.parse(loaded);
            setSelectedProgression(prog);
            setBpm(prog.bpm || 80);
            setLoopEnd(Math.min(prog.chords?.length - 1 || 3, 7));
            sessionStorage.removeItem('practice_load');
        } else if (progs.length > 0) {
            setSelectedProgression(progs[0]);
            setBpm(progs[0].bpm || 80);
            setLoopEnd(Math.min(progs[0].chords?.length - 1 || 3, 7));
        }
    }, []);

    useEffect(() => {
        if (synth) synth.volume.value = isMuted ? -Infinity : (volume / 100) * 12 - 12;
    }, [volume, isMuted]);

    useEffect(() => {
        stateRef.current = { currentChordIndex, currentBeat, isCountingIn, countInBeat };
    }, [currentChordIndex, currentBeat, isCountingIn, countInBeat]);

    const loopChords = selectedProgression?.chords?.slice(loopStart, loopEnd + 1) || [];
    const currentChordNotes = loopChords[currentChordIndex]?.notes?.map(n => n.replace(/[0-9]/g, '')) || [];

    const playMetronomeTick = useCallback((isAccent) => {
        if (!metronomeEnabled) return;
        if (isAccent) metronomeHigh?.triggerAttackRelease('C2', '16n');
        else metronomeLow?.triggerAttackRelease('G1', '16n');
    }, [metronomeEnabled]);

    const playChord = useCallback((chord) => {
        if (!chord?.notes) return;
        synth?.triggerAttackRelease(chord.notes, (60 / bpm) * beatsPerChord * 0.9);
    }, [bpm, beatsPerChord]);

    const stop = useCallback(() => {
        setIsPlaying(false);
        setIsCountingIn(false);
        if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
    }, []);

    const start = useCallback(async () => {
        if (loopChords.length === 0) return;
        await Tone.start();
        initAudio();
        setCurrentChordIndex(0);
        setCurrentBeat(0);
        if (countIn) { setIsCountingIn(true); setCountInBeat(0); stateRef.current.isCountingIn = true; stateRef.current.countInBeat = 0; }
        setIsPlaying(true);
        playMetronomeTick(true);
        intervalRef.current = setInterval(() => {
            const state = stateRef.current;
            if (state.isCountingIn) {
                const next = state.countInBeat + 1;
                if (next >= beatsPerChord) {
                    setIsCountingIn(false); setCountInBeat(0); stateRef.current.isCountingIn = false; stateRef.current.countInBeat = 0;
                    playChord(loopChords[0]); playMetronomeTick(true); setCurrentBeat(0); stateRef.current.currentBeat = 0;
                } else { setCountInBeat(next); stateRef.current.countInBeat = next; playMetronomeTick(next === 0); }
            } else {
                const nextBeat = state.currentBeat + 1;
                if (nextBeat >= beatsPerChord) {
                    let nextChord = state.currentChordIndex + 1;
                    if (nextChord >= loopChords.length) nextChord = 0;
                    setCurrentChordIndex(nextChord); setCurrentBeat(0); stateRef.current.currentChordIndex = nextChord; stateRef.current.currentBeat = 0;
                    playChord(loopChords[nextChord]); playMetronomeTick(true);
                } else { setCurrentBeat(nextBeat); stateRef.current.currentBeat = nextBeat; playMetronomeTick(false); }
            }
        }, (60 / bpm) * 1000);
    }, [loopChords, bpm, beatsPerChord, countIn, playChord, playMetronomeTick]);

    const togglePlay = useCallback(() => { isPlaying ? stop() : start(); }, [isPlaying, start, stop]);

    useEffect(() => { return () => { if (intervalRef.current) clearInterval(intervalRef.current); }; }, []);
    useEffect(() => { stop(); setCurrentChordIndex(0); setCurrentBeat(0); }, [selectedProgression, stop]);

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-6 max-w-6xl">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                            <Zap className="w-7 h-7 text-orange-400" />Practice Session
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">Focused practice with metronome sync</p>
                    </div>
                    <Link to="/library" className="text-sm text-orange-400 hover:text-orange-300">← Back to Library</Link>
                </div>

                {progressions.length === 0 ? (
                    <div className="bg-slate-800/30 rounded-2xl p-12 border border-slate-700/30 text-center">
                        <Guitar className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-400 mb-2">No progressions to practice</p>
                        <Link to="/workspace" className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl">Go to Workspace</Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-6">
                        <div className="space-y-4">
                            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                                <h3 className="text-sm font-medium text-slate-400 mb-3">Select Progression</h3>
                                <select value={selectedProgression?.id || ''} onChange={(e) => {
                                    const prog = progressions.find(p => p.id === e.target.value);
                                    if (prog) { setSelectedProgression(prog); setBpm(prog.bpm || 80); setLoopStart(0); setLoopEnd(Math.min(prog.chords?.length - 1 || 3, 7)); }
                                }} className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500">
                                    {progressions.map(prog => <option key={prog.id} value={prog.id}>{prog.name} ({prog.key} {prog.mode})</option>)}
                                </select>
                                {selectedProgression && <p className="text-xs text-slate-500 mt-2 font-mono">{selectedProgression.chords?.map(c => c.name).join(' → ')}</p>}
                            </div>

                            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                                <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2"><Repeat className="w-4 h-4" />Loop Range</h3>
                                <div className="flex items-center gap-2 mb-3">
                                    {selectedProgression?.chords?.map((chord, idx) => (
                                        <button key={idx} onClick={() => { if (idx <= loopEnd) setLoopStart(idx); if (idx >= loopStart) setLoopEnd(idx); }}
                                            className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${idx >= loopStart && idx <= loopEnd ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}>{chord.name}</button>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between text-xs text-slate-500"><span>Chord {loopStart + 1}</span><span>→</span><span>Chord {loopEnd + 1}</span></div>
                            </div>

                            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                                <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2"><Settings2 className="w-4 h-4" />Settings</h3>
                                <div className="mb-4">
                                    <div className="flex items-center justify-between mb-2"><span className="text-sm text-slate-300">Tempo</span><span className="text-sm text-orange-400 font-mono">{bpm} BPM</span></div>
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => setBpm(Math.max(40, bpm - 5))} className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><ChevronLeft className="w-4 h-4 text-slate-300" /></button>
                                        <input type="range" min="40" max="200" value={bpm} onChange={(e) => setBpm(parseInt(e.target.value))} className="flex-1 accent-orange-500" />
                                        <button onClick={() => setBpm(Math.min(200, bpm + 5))} className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg"><ChevronRight className="w-4 h-4 text-slate-300" /></button>
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <div className="flex items-center justify-between mb-2"><span className="text-sm text-slate-300">Beats per chord</span><span className="text-sm text-slate-400">{beatsPerChord}</span></div>
                                    <div className="flex gap-2">{[2, 4, 8].map(b => <button key={b} onClick={() => setBeatsPerChord(b)} className={`flex-1 py-2 rounded-lg text-sm font-medium ${beatsPerChord === b ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{b}</button>)}</div>
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center justify-between cursor-pointer"><span className="text-sm text-slate-300">Metronome</span>
                                        <button onClick={() => setMetronomeEnabled(!metronomeEnabled)} className={`w-10 h-6 rounded-full ${metronomeEnabled ? 'bg-orange-500' : 'bg-slate-600'}`}><div className={`w-4 h-4 bg-white rounded-full mx-1 ${metronomeEnabled ? 'translate-x-4' : ''}`} /></button>
                                    </label>
                                    <label className="flex items-center justify-between cursor-pointer"><span className="text-sm text-slate-300">Count-in</span>
                                        <button onClick={() => setCountIn(!countIn)} className={`w-10 h-6 rounded-full ${countIn ? 'bg-orange-500' : 'bg-slate-600'}`}><div className={`w-4 h-4 bg-white rounded-full mx-1 ${countIn ? 'translate-x-4' : ''}`} /></button>
                                    </label>
                                </div>
                                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-700">
                                    <button onClick={() => setIsMuted(!isMuted)} className="p-1.5 text-slate-400 hover:text-white">{isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}</button>
                                    <input type="range" min="0" max="100" value={isMuted ? 0 : volume} onChange={(e) => { setVolume(parseInt(e.target.value)); setIsMuted(false); }} className="flex-1 accent-orange-500" />
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 space-y-4">
                            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                                {isCountingIn && <div className="text-center mb-4"><p className="text-sm text-slate-400">Count-in</p><p className="text-6xl font-bold text-orange-400">{countInBeat + 1}</p></div>}
                                {!isCountingIn && (
                                    <div className="text-center mb-4">
                                        <p className="text-sm text-slate-400">Now Playing</p>
                                        <p className="text-4xl font-bold text-white">{loopChords[currentChordIndex]?.name || '—'}</p>
                                        <p className="text-sm text-slate-500">{loopChords[currentChordIndex]?.romanNumeral}</p>
                                    </div>
                                )}
                                <div className="flex gap-1 mb-4">{Array.from({ length: beatsPerChord }).map((_, i) => <div key={i} className={`flex-1 h-2 rounded-full ${i <= currentBeat && !isCountingIn ? 'bg-orange-500' : 'bg-slate-700'}`} />)}</div>
                                <div className="flex items-center justify-center gap-4">
                                    <button onClick={togglePlay} className={`p-4 rounded-full ${isPlaying ? 'bg-orange-500 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'}`}>
                                        {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                                    </button>
                                </div>
                                <div className="flex gap-2 mt-4 justify-center">
                                    {loopChords.map((chord, idx) => (
                                        <div key={idx} className={`px-3 py-2 rounded-lg text-sm font-medium ${idx === currentChordIndex && !isCountingIn ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-400'}`}>{chord.name}</div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                                <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2"><Guitar className="w-4 h-4 text-orange-400" />Fretboard</h3>
                                <Fretboard tuning="standard" numFrets={12} rootNote={selectedProgression?.key || 'C'} mode="notes" highlightedNotes={currentChordNotes} showNoteNames={true} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
