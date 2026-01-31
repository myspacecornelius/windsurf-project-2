import { Eye, EyeOff, Guitar, Settings2 } from 'lucide-react';
import { useState } from 'react';
import { complexityLevels, getChordFingering, getNoteAtFret, guitarStrings } from '../data/guitarChords';

export default function GuitarTabDisplay({ progression }) {
    const [showNotes, setShowNotes] = useState(true);
    const [showFrets, setShowFrets] = useState(true);
    const [complexity, setComplexity] = useState('basic');

    if (!progression || progression.length === 0) {
        return null;
    }

    return (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-6 md:p-8 mb-8 border border-slate-700/50">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <Guitar className="w-5 h-5 text-amber-400" />
                    Guitar Tabs
                </h2>

                {/* Controls */}
                <div className="flex flex-wrap items-center gap-4">
                    {/* Complexity Selector */}
                    <div className="flex items-center gap-2">
                        <Settings2 className="w-4 h-4 text-slate-400" />
                        <select
                            value={complexity}
                            onChange={(e) => setComplexity(e.target.value)}
                            className="bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        >
                            {Object.entries(complexityLevels).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </div>

                    {/* Toggle Buttons */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setShowNotes(!showNotes)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${showNotes
                                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                    : 'bg-slate-700/50 text-slate-400 border border-slate-600 hover:border-slate-500'
                                }`}
                        >
                            {showNotes ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                            Notes
                        </button>

                        <button
                            onClick={() => setShowFrets(!showFrets)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${showFrets
                                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                    : 'bg-slate-700/50 text-slate-400 border border-slate-600 hover:border-slate-500'
                                }`}
                        >
                            {showFrets ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                            Frets
                        </button>
                    </div>
                </div>
            </div>

            {/* Tab Display */}
            <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                    {/* String labels and tab grid */}
                    <div className="flex">
                        {/* String labels column */}
                        <div className="flex flex-col pr-3 border-r border-slate-600/50">
                            {guitarStrings.slice().reverse().map((string, idx) => (
                                <div
                                    key={idx}
                                    className="h-8 flex items-center justify-end text-sm font-mono text-slate-400"
                                >
                                    {string}
                                </div>
                            ))}
                        </div>

                        {/* Chords */}
                        <div className="flex">
                            {progression.map((chordData, chordIdx) => {
                                const fingering = getChordFingering(chordData.chord, complexity);

                                return (
                                    <div key={chordIdx} className="flex flex-col px-4 border-r border-slate-700/30 last:border-r-0">
                                        {/* Chord name header */}
                                        <div className="text-center mb-2 pb-2 border-b border-slate-600/30">
                                            <span className="text-sm font-semibold text-white">{chordData.chord}</span>
                                        </div>

                                        {/* Fret positions for each string (reversed for display - high e on top) */}
                                        {guitarStrings.slice().reverse().map((_, stringDisplayIdx) => {
                                            const stringIdx = 5 - stringDisplayIdx; // Convert display index to actual string index
                                            const fret = fingering ? fingering[stringIdx] : null;
                                            const note = fret !== null && fret >= 0 ? getNoteAtFret(stringIdx, fret) : null;

                                            return (
                                                <div
                                                    key={stringDisplayIdx}
                                                    className="h-8 flex items-center justify-center min-w-[60px] relative"
                                                >
                                                    {/* String line */}
                                                    <div className="absolute inset-x-0 top-1/2 h-px bg-slate-600/50" />

                                                    {/* Fret/Note display */}
                                                    {fret === null ? (
                                                        <span className="relative z-10 text-slate-500 text-xs">?</span>
                                                    ) : fret === -1 ? (
                                                        <span className="relative z-10 text-red-400 text-sm font-bold">×</span>
                                                    ) : (
                                                        <div className="relative z-10 flex flex-col items-center">
                                                            {showFrets && (
                                                                <span className={`text-sm font-mono font-bold ${fret === 0 ? 'text-green-400' : 'text-amber-400'
                                                                    }`}>
                                                                    {fret === 0 ? 'O' : fret}
                                                                </span>
                                                            )}
                                                            {showNotes && note && (
                                                                <span className={`text-xs text-slate-400 ${showFrets ? '-mt-1' : ''}`}>
                                                                    {note}
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="mt-4 pt-4 border-t border-slate-700/30 flex flex-wrap gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                            <span className="text-red-400 font-bold">×</span> = Muted
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="text-green-400 font-bold">O</span> = Open string
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="text-amber-400 font-bold">3</span> = Fret number
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
