import { Bot } from 'lucide-react';

export default function AICoachPage() {
    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-16 max-w-4xl">
                <div className="text-center">
                    <div className="inline-flex p-4 bg-cyan-500/10 rounded-2xl mb-6">
                        <Bot className="w-12 h-12 text-cyan-400" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">AI Coach</h1>
                    <p className="text-slate-400 text-lg mb-8">
                        Your personalized AI-powered guitar learning assistant.
                    </p>
                    <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50">
                        <p className="text-slate-300">Coming soon...</p>
                        <p className="text-slate-500 text-sm mt-2">
                            Get real-time feedback, personalized practice plans, and AI-generated exercises.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
