import {
    BookOpen,
    Clock,
    Edit3,
    Heart,
    MoreVertical,
    Music,
    Play,
    Search,
    Star,
    Trash2,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    deleteProgression,
    getAllProgressions,
    renameProgression,
    toggleFavorite,
} from '../lib/storage';

export default function LibraryPage() {
    const [progressions, setProgressions] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('all'); // 'all', 'favorites'
    const [sortBy, setSortBy] = useState('recent'); // 'recent', 'name', 'key'
    const [menuOpen, setMenuOpen] = useState(null);
    const [renameId, setRenameId] = useState(null);
    const [renameName, setRenameName] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    const navigate = useNavigate();

    // Load progressions
    useEffect(() => {
        loadProgressions();
    }, []);

    const loadProgressions = () => {
        setProgressions(getAllProgressions());
    };

    // Filter and sort progressions
    const filteredProgressions = progressions
        .filter(p => {
            if (filter === 'favorites' && !p.favorite) return false;
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                return (
                    p.name.toLowerCase().includes(q) ||
                    p.key.toLowerCase().includes(q) ||
                    p.tags?.some(t => t.toLowerCase().includes(q))
                );
            }
            return true;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'key':
                    return a.key.localeCompare(b.key);
                case 'recent':
                default:
                    return b.timestamp - a.timestamp;
            }
        });

    // Handle favorite toggle
    const handleToggleFavorite = (id) => {
        toggleFavorite(id);
        loadProgressions();
    };

    // Handle rename
    const handleRename = (id) => {
        if (!renameName.trim()) return;
        renameProgression(id, renameName);
        setRenameId(null);
        setRenameName('');
        loadProgressions();
    };

    // Handle delete
    const handleDelete = (id) => {
        deleteProgression(id);
        setDeleteConfirm(null);
        loadProgressions();
    };

    // Load into workspace
    const handleLoadToWorkspace = (progression) => {
        // Store in sessionStorage for workspace to pick up
        sessionStorage.setItem('workspace_load', JSON.stringify(progression));
        navigate('/workspace');
    };

    // Load into practice session
    const handleLoadToPractice = (progression) => {
        sessionStorage.setItem('practice_load', JSON.stringify(progression));
        navigate('/practice-session');
    };

    // Format timestamp
    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        if (diff < 604800000) return `${Math.floor(diff / 86400000)}d ago`;

        return date.toLocaleDateString();
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-6 max-w-5xl">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                            <BookOpen className="w-7 h-7 text-orange-400" />
                            My Library
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">
                            {progressions.length} saved progression{progressions.length !== 1 ? 's' : ''}
                        </p>
                    </div>

                    <Link
                        to="/workspace"
                        className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                    >
                        <Music className="w-4 h-4" />
                        New Progression
                    </Link>
                </div>

                {/* Search and Filters */}
                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 mb-6">
                    <div className="flex flex-wrap gap-4">
                        {/* Search */}
                        <div className="flex-1 min-w-[200px] relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by name, key, or tag..."
                                className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>

                        {/* Filter */}
                        <div className="flex rounded-xl overflow-hidden border border-slate-600">
                            <button
                                onClick={() => setFilter('all')}
                                className={`px-4 py-2 text-sm font-medium transition-colors ${filter === 'all'
                                        ? 'bg-orange-500 text-white'
                                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                    }`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => setFilter('favorites')}
                                className={`px-4 py-2 text-sm font-medium transition-colors flex items-center gap-1.5 ${filter === 'favorites'
                                        ? 'bg-orange-500 text-white'
                                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                    }`}
                            >
                                <Star className="w-3.5 h-3.5" />
                                Favorites
                            </button>
                        </div>

                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-slate-700/50 border border-slate-600 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                            <option value="recent">Most Recent</option>
                            <option value="name">Name A-Z</option>
                            <option value="key">By Key</option>
                        </select>
                    </div>
                </div>

                {/* Progressions List */}
                {filteredProgressions.length === 0 ? (
                    <div className="bg-slate-800/30 rounded-2xl p-12 border border-slate-700/30 text-center">
                        {progressions.length === 0 ? (
                            <>
                                <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                                <p className="text-slate-400 mb-2">Your library is empty</p>
                                <p className="text-slate-500 text-sm mb-4">
                                    Create and save progressions from the Workspace
                                </p>
                                <Link
                                    to="/workspace"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                                >
                                    <Music className="w-4 h-4" />
                                    Go to Workspace
                                </Link>
                            </>
                        ) : (
                            <>
                                <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                                <p className="text-slate-400">No progressions match your search</p>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredProgressions.map((prog) => (
                            <div
                                key={prog.id}
                                className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 hover:border-slate-600 transition-all group"
                            >
                                <div className="flex items-start gap-4">
                                    {/* Favorite button */}
                                    <button
                                        onClick={() => handleToggleFavorite(prog.id)}
                                        className={`mt-1 p-1.5 rounded-lg transition-colors ${prog.favorite
                                                ? 'text-yellow-400 bg-yellow-400/10'
                                                : 'text-slate-500 hover:text-yellow-400 hover:bg-slate-700'
                                            }`}
                                    >
                                        <Star className={`w-4 h-4 ${prog.favorite ? 'fill-current' : ''}`} />
                                    </button>

                                    {/* Main content */}
                                    <div className="flex-1 min-w-0">
                                        {renameId === prog.id ? (
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={renameName}
                                                    onChange={(e) => setRenameName(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleRename(prog.id)}
                                                    autoFocus
                                                    className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                                />
                                                <button
                                                    onClick={() => handleRename(prog.id)}
                                                    className="px-3 py-1.5 bg-orange-500 text-white rounded-lg text-sm"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    onClick={() => setRenameId(null)}
                                                    className="p-1.5 text-slate-400 hover:text-white"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <h3 className="font-semibold text-white truncate">{prog.name}</h3>
                                                <div className="flex items-center gap-3 mt-1 text-sm">
                                                    <span className="text-orange-400 font-medium">
                                                        {prog.key} {prog.mode}
                                                    </span>
                                                    <span className="text-slate-500">•</span>
                                                    <span className="text-slate-400">
                                                        {prog.chords?.length || 0} chords
                                                    </span>
                                                    <span className="text-slate-500">•</span>
                                                    <span className="text-slate-400">{prog.bpm} BPM</span>
                                                </div>
                                                <p className="text-xs text-slate-500 mt-1 font-mono truncate">
                                                    {prog.chords?.map(c => c.name).join(' → ')}
                                                </p>
                                                {prog.tags?.length > 0 && (
                                                    <div className="flex flex-wrap gap-1 mt-2">
                                                        {prog.tags.map((tag, idx) => (
                                                            <span
                                                                key={idx}
                                                                className="text-xs px-2 py-0.5 bg-slate-700 text-slate-400 rounded-full"
                                                            >
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>

                                    {/* Timestamp */}
                                    <div className="text-xs text-slate-500 flex items-center gap-1 shrink-0">
                                        <Clock className="w-3 h-3" />
                                        {formatDate(prog.timestamp)}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-1 shrink-0">
                                        <button
                                            onClick={() => handleLoadToWorkspace(prog)}
                                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                                            title="Open in Workspace"
                                        >
                                            <Play className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleLoadToPractice(prog)}
                                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                                            title="Practice"
                                        >
                                            <Heart className="w-4 h-4" />
                                        </button>

                                        {/* More menu */}
                                        <div className="relative">
                                            <button
                                                onClick={() => setMenuOpen(menuOpen === prog.id ? null : prog.id)}
                                                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>

                                            {menuOpen === prog.id && (
                                                <div className="absolute right-0 top-full mt-1 w-40 bg-slate-800 border border-slate-700 rounded-xl shadow-xl py-1 z-10">
                                                    <button
                                                        onClick={() => {
                                                            setRenameId(prog.id);
                                                            setRenameName(prog.name);
                                                            setMenuOpen(null);
                                                        }}
                                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                                                    >
                                                        <Edit3 className="w-4 h-4" />
                                                        Rename
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            setDeleteConfirm(prog.id);
                                                            setMenuOpen(null);
                                                        }}
                                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-slate-700 transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm border border-slate-700">
                        <h3 className="text-lg font-semibold text-white mb-2">Delete Progression?</h3>
                        <p className="text-slate-400 text-sm mb-6">
                            This action cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteConfirm(null)}
                                className="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => handleDelete(deleteConfirm)}
                                className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-medium rounded-xl transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
