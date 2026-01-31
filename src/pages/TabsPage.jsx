import { FileText } from 'lucide-react';

export default function TabsPage() {
    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-16 max-w-4xl">
                <div className="text-center">
                    <div className="inline-flex p-4 bg-orange-500/10 rounded-2xl mb-6">
                        <FileText className="w-12 h-12 text-orange-400" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Tabs</h1>
                    <p className="text-slate-400 text-lg mb-8">
                        Browse thousands of guitar tabs for your favorite songs.
                    </p>
                    <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50">
                        <p className="text-slate-300">Coming soon...</p>
                        <p className="text-slate-500 text-sm mt-2">
                            Search and play along with accurate guitar tablature.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
