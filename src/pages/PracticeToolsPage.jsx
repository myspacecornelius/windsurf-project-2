import { Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PracticeToolsPage() {
    const tools = [
        { name: 'Metronome', path: '/practice-tools/metronome', description: 'Keep perfect time' },
        { name: 'Tuner', path: '/practice-tools/tuner', description: 'Tune your guitar' },
        { name: 'Chord Generator', path: '/', description: 'Generate chord progressions' },
    ];

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-16 max-w-4xl">
                <div className="text-center mb-12">
                    <div className="inline-flex p-4 bg-amber-500/10 rounded-2xl mb-6">
                        <Wrench className="w-12 h-12 text-amber-400" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Practice Tools</h1>
                    <p className="text-slate-400 text-lg">
                        Essential tools to enhance your practice sessions.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    {tools.map((tool) => (
                        <Link
                            key={tool.name}
                            to={tool.path}
                            className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-amber-500/50 hover:bg-slate-800/70 transition-all group"
                        >
                            <h3 className="text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
                                {tool.name}
                            </h3>
                            <p className="text-slate-500 text-sm mt-1">{tool.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
