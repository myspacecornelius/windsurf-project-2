import { ArrowRight, Guitar, Music, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ChordsPage() {
    const tools = [
        {
            title: 'Fretboard Explorer',
            description: 'Visualize scales and chords across the entire neck with interactive audio',
            icon: Guitar,
            path: '/chords/fretboard',
            color: 'orange',
            featured: true,
        },
        {
            title: 'Chord Progression Generator',
            description: 'Generate inspiring chord progressions in any key',
            icon: Sparkles,
            path: '/',
            color: 'purple',
        },
        {
            title: 'Chord Library',
            description: 'Browse all chord shapes and voicings',
            icon: Music,
            path: '/chords',
            color: 'blue',
            comingSoon: true,
        },
    ];

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-12 max-w-5xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex p-4 bg-purple-500/10 rounded-2xl mb-6">
                        <Music className="w-12 h-12 text-purple-400" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Chords & Scales</h1>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Master chord shapes, explore scales across the fretboard, and generate progressions.
                    </p>
                </div>

                {/* Tools Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tools.map((tool) => (
                        <Link
                            key={tool.title}
                            to={tool.comingSoon ? '#' : tool.path}
                            className={`group relative bg-slate-800/50 rounded-2xl p-6 border transition-all ${tool.featured
                                    ? 'border-orange-500/50 hover:border-orange-500 md:col-span-2 lg:col-span-1'
                                    : 'border-slate-700/50 hover:border-slate-600'
                                } ${tool.comingSoon ? 'opacity-60 cursor-not-allowed' : 'hover:bg-slate-800/70'}`}
                            onClick={(e) => tool.comingSoon && e.preventDefault()}
                        >
                            {tool.featured && (
                                <div className="absolute -top-3 left-4 px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
                                    Featured
                                </div>
                            )}
                            {tool.comingSoon && (
                                <div className="absolute -top-3 left-4 px-3 py-1 bg-slate-600 text-slate-300 text-xs font-semibold rounded-full">
                                    Coming Soon
                                </div>
                            )}

                            <div className={`inline-flex p-3 rounded-xl mb-4 ${tool.color === 'orange' ? 'bg-orange-500/10' :
                                    tool.color === 'purple' ? 'bg-purple-500/10' :
                                        'bg-blue-500/10'
                                }`}>
                                <tool.icon className={`w-6 h-6 ${tool.color === 'orange' ? 'text-orange-400' :
                                        tool.color === 'purple' ? 'text-purple-400' :
                                            'text-blue-400'
                                    }`} />
                            </div>

                            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                                {tool.title}
                            </h3>
                            <p className="text-slate-400 text-sm mb-4">
                                {tool.description}
                            </p>

                            {!tool.comingSoon && (
                                <div className="flex items-center text-sm text-orange-400 font-medium">
                                    Open tool
                                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                </div>
                            )}
                        </Link>
                    ))}
                </div>

                {/* Quick Info */}
                <div className="mt-12 grid md:grid-cols-2 gap-6">
                    <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
                        <h3 className="text-lg font-semibold text-white mb-3">Why Learn Chord Shapes?</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Understanding how chords are built and where they appear on the fretboard unlocks
                            your ability to play in any position, improvise freely, and write your own music.
                        </p>
                    </div>
                    <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700/30">
                        <h3 className="text-lg font-semibold text-white mb-3">The CAGED System</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            The CAGED system connects five basic chord shapes across the neck. Use our
                            Fretboard Explorer to visualize how these shapes repeat at different positions.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
