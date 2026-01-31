import {
    Download,
    Guitar,
    Key,
    Music,
    RefreshCw,
    Sliders,
    Sparkles,
    Zap
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function BluesRockTabGenerator() {
    // State for tab generation
    const [style, setStyle] = useState('hendrix');
    const [selectedKey, setSelectedKey] = useState('E');
    const [tempo, setTempo] = useState(120);
    const [difficulty, setDifficulty] = useState('intermediate');
    const [measures, setMeasures] = useState(8);
    const [includeSolo, setIncludeSolo] = useState(true);

    // State for generated content
    const [tablature, setTablature] = useState('');
    const [musicXml, setMusicXml] = useState('');
    const [metadata, setMetadata] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // State for variations
    const [variationType, setVariationType] = useState('markov');
    const [creativity, setCreativity] = useState(0.7);
    const [variation, setVariation] = useState('');

    // State for transposition
    const [transposeFrom, setTransposeFrom] = useState('E');
    const [transposeTo, setTransposeTo] = useState('G');

    // AlphaTab reference
    const alphaTabRef = useRef(null);
    const apiRef = useRef(null);

    const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

    // Initialize AlphaTab
    useEffect(() => {
        if (typeof window !== 'undefined' && window.alphaTab && alphaTabRef.current && tablature) {
            try {
                // Initialize alphaTab
                const settings = {
                    file: null,
                    tex: convertTabToAlphaTab(tablature),
                    player: {
                        enablePlayer: true,
                        enableCursor: true,
                        enableUserInteraction: true,
                        soundFont: 'https://cdn.jsdelivr.net/npm/@coderline/alphatab@latest/dist/soundfont/sonivox.sf2'
                    },
                    display: {
                        layoutMode: 'page',
                        staveProfile: 'tab'
                    }
                };

                apiRef.current = new window.alphaTab.AlphaTabApi(alphaTabRef.current, settings);
            } catch (err) {
                console.error('AlphaTab initialization error:', err);
            }
        }
    }, [tablature]);

    // Generate tab
    const generateTab = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:8000/generate_tab', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    style,
                    key: selectedKey,
                    tempo,
                    difficulty,
                    measures,
                    include_solo: includeSolo
                })
            });

            if (!response.ok) throw new Error('Failed to generate tab');

            const data = await response.json();
            setTablature(data.tablature);
            setMusicXml(data.musicxml);
            setMetadata(data.metadata);
        } catch (err) {
            setError(err.message);
            // Use mock data if backend is not available
            generateMockTab();
        } finally {
            setLoading(false);
        }
    };

    // Generate variation
    const generateVariation = async () => {
        if (!tablature) return;

        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/generate_variation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    original_tab: tablature,
                    variation_type: variationType,
                    creativity
                })
            });

            if (!response.ok) throw new Error('Failed to generate variation');

            const data = await response.json();
            setVariation(data.variation);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Transpose tab
    const transposeTab = async () => {
        if (!tablature) return;

        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/transpose', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tab_content: tablature,
                    from_key: transposeFrom,
                    to_key: transposeTo
                })
            });

            if (!response.ok) throw new Error('Failed to transpose');

            const data = await response.json();
            setTablature(data.transposed_tab);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Generate mock tab for demo
    const generateMockTab = () => {
        const mockTab = `
${style === 'hendrix' ? 'Hendrix Style' : 'SRV Style'} - ${selectedKey} ${difficulty}
Tempo: ${tempo} BPM

e|---${difficulty === 'beginner' ? '0---3---0---' : difficulty === 'intermediate' ? '8b10--8--5---' : '15b17r15p12----12-15p12----'}|
B|---${difficulty === 'beginner' ? '0---3---0---' : difficulty === 'intermediate' ? '----------8--' : '---------------15----------'}|
G|---${difficulty === 'beginner' ? '0---4---0---' : difficulty === 'intermediate' ? '-------------' : '----------------------------'}|
D|---${difficulty === 'beginner' ? '2---5---2---' : difficulty === 'intermediate' ? '-------------' : '----------------------------'}|
A|---${difficulty === 'beginner' ? '2---5---2---' : difficulty === 'intermediate' ? '-------------' : '----------------------------'}|
E|---${difficulty === 'beginner' ? '0---3---0---' : difficulty === 'intermediate' ? '-------------' : '----------------------------'}|
    `.trim();

        setTablature(mockTab);
        setMetadata({
            style,
            key: selectedKey,
            tempo,
            difficulty,
            measures,
            techniques: difficulty === 'beginner' ? ['strumming'] : ['bend', 'vibrato', 'hammer-on', 'pull-off'],
            chord_progression: ['E7', 'A7', 'B7']
        });
    };

    // Convert tab to AlphaTab format
    const convertTabToAlphaTab = (tab) => {
        // Basic conversion - this would need more sophisticated parsing
        return `
\\title "${style === 'hendrix' ? 'Hendrix' : 'SRV'} Blues"
\\tempo ${tempo}
.
${tab}
    `;
    };

    // Download tab as text file
    const downloadTab = () => {
        const blob = new Blob([tablature], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${style}_${selectedKey}_tab.txt`;
        a.click();
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
            <div className="container mx-auto px-4 py-6 max-w-7xl">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Guitar className="w-8 h-8 text-purple-400" />
                        Blues-Rock Tab Generator
                    </h1>
                    <p className="text-slate-400 mt-2">
                        Generate authentic tabs in the style of Hendrix and SRV with AI-powered variations
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Controls Panel */}
                    <div className="lg:col-span-1 space-y-4">
                        {/* Style Selection */}
                        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                            <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                                <Music className="w-4 h-4" />
                                Style
                            </h3>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    onClick={() => setStyle('hendrix')}
                                    className={`p-3 rounded-lg font-medium transition-all ${style === 'hendrix'
                                            ? 'bg-purple-500 text-white'
                                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    Jimi Hendrix
                                </button>
                                <button
                                    onClick={() => setStyle('srv')}
                                    className={`p-3 rounded-lg font-medium transition-all ${style === 'srv'
                                            ? 'bg-purple-500 text-white'
                                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    SRV
                                </button>
                            </div>
                        </div>

                        {/* Generation Settings */}
                        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                            <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                                <Sliders className="w-4 h-4" />
                                Settings
                            </h3>

                            {/* Key */}
                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-400 mb-1">Key</label>
                                <select
                                    value={selectedKey}
                                    onChange={(e) => setSelectedKey(e.target.value)}
                                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                >
                                    {keys.map(k => <option key={k} value={k}>{k}</option>)}
                                </select>
                            </div>

                            {/* Tempo */}
                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-400 mb-1">
                                    Tempo: {tempo} BPM
                                </label>
                                <input
                                    type="range"
                                    min="60"
                                    max="180"
                                    value={tempo}
                                    onChange={(e) => setTempo(parseInt(e.target.value))}
                                    className="w-full accent-purple-500"
                                />
                            </div>

                            {/* Difficulty */}
                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-400 mb-1">Difficulty</label>
                                <div className="grid grid-cols-3 gap-1">
                                    {['beginner', 'intermediate', 'advanced'].map(level => (
                                        <button
                                            key={level}
                                            onClick={() => setDifficulty(level)}
                                            className={`px-2 py-1.5 rounded text-xs font-medium capitalize transition-all ${difficulty === level
                                                    ? 'bg-purple-500 text-white'
                                                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                                }`}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Measures */}
                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-400 mb-1">
                                    Measures: {measures}
                                </label>
                                <input
                                    type="range"
                                    min="4"
                                    max="16"
                                    value={measures}
                                    onChange={(e) => setMeasures(parseInt(e.target.value))}
                                    className="w-full accent-purple-500"
                                />
                            </div>

                            {/* Include Solo */}
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={includeSolo}
                                    onChange={(e) => setIncludeSolo(e.target.checked)}
                                    className="rounded border-slate-600 bg-slate-700 text-purple-500 focus:ring-purple-500"
                                />
                                <span className="text-sm text-slate-300">Include Solo Section</span>
                            </label>

                            {/* Generate Button */}
                            <button
                                onClick={generateTab}
                                disabled={loading}
                                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 text-white font-medium rounded-xl transition-all"
                            >
                                {loading ? (
                                    <RefreshCw className="w-4 h-4 animate-spin" />
                                ) : (
                                    <Sparkles className="w-4 h-4" />
                                )}
                                Generate Tab
                            </button>
                        </div>

                        {/* ML Variations */}
                        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                            <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4" />
                                AI Variations
                            </h3>

                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-400 mb-1">Method</label>
                                <div className="grid grid-cols-2 gap-1">
                                    <button
                                        onClick={() => setVariationType('markov')}
                                        className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${variationType === 'markov'
                                                ? 'bg-purple-500 text-white'
                                                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                            }`}
                                    >
                                        Markov
                                    </button>
                                    <button
                                        onClick={() => setVariationType('transformer')}
                                        className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${variationType === 'transformer'
                                                ? 'bg-purple-500 text-white'
                                                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                            }`}
                                    >
                                        Transformer
                                    </button>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="block text-xs font-medium text-slate-400 mb-1">
                                    Creativity: {creativity.toFixed(1)}
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.1"
                                    value={creativity}
                                    onChange={(e) => setCreativity(parseFloat(e.target.value))}
                                    className="w-full accent-purple-500"
                                />
                            </div>

                            <button
                                onClick={generateVariation}
                                disabled={!tablature || loading}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white rounded-lg transition-colors"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Generate Variation
                            </button>
                        </div>

                        {/* Transposition */}
                        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                            <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                                <Key className="w-4 h-4" />
                                Transpose
                            </h3>

                            <div className="grid grid-cols-2 gap-2 mb-3">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1">From</label>
                                    <select
                                        value={transposeFrom}
                                        onChange={(e) => setTransposeFrom(e.target.value)}
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    >
                                        {keys.map(k => <option key={k} value={k}>{k}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1">To</label>
                                    <select
                                        value={transposeTo}
                                        onChange={(e) => setTransposeTo(e.target.value)}
                                        className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-2 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    >
                                        {keys.map(k => <option key={k} value={k}>{k}</option>)}
                                    </select>
                                </div>
                            </div>

                            <button
                                onClick={transposeTab}
                                disabled={!tablature || loading}
                                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white rounded-lg transition-colors"
                            >
                                <Key className="w-4 h-4" />
                                Transpose
                            </button>
                        </div>
                    </div>

                    {/* Tab Display */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* Tab Output */}
                        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-white">Generated Tab</h3>
                                {tablature && (
                                    <button
                                        onClick={downloadTab}
                                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors"
                                    >
                                        <Download className="w-4 h-4" />
                                        Download
                                    </button>
                                )}
                            </div>

                            {error && (
                                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                                    {error}
                                </div>
                            )}

                            {tablature ? (
                                <pre className="bg-slate-900/50 rounded-lg p-4 overflow-x-auto text-green-400 font-mono text-sm">
                                    {tablature}
                                </pre>
                            ) : (
                                <div className="text-center py-12 text-slate-500">
                                    <Guitar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                    <p>Generate a tab to see it here</p>
                                </div>
                            )}

                            {/* Metadata */}
                            {metadata && (
                                <div className="mt-4 pt-4 border-t border-slate-700">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-slate-400">Techniques:</span>
                                            <div className="flex flex-wrap gap-1 mt-1">
                                                {metadata.techniques?.map(tech => (
                                                    <span key={tech} className="px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded text-xs">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="text-slate-400">Progression:</span>
                                            <div className="text-white mt-1">
                                                {metadata.chord_progression?.join(' - ')}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Variation Output */}
                        {variation && (
                            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                                <h3 className="text-lg font-semibold text-white mb-4">AI Variation</h3>
                                <pre className="bg-slate-900/50 rounded-lg p-4 overflow-x-auto text-blue-400 font-mono text-sm">
                                    {variation}
                                </pre>
                            </div>
                        )}

                        {/* AlphaTab Renderer */}
                        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                            <h3 className="text-lg font-semibold text-white mb-4">Visual Notation</h3>
                            <div
                                ref={alphaTabRef}
                                className="bg-white rounded-lg p-4 min-h-[200px]"
                                data-tex="true"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
