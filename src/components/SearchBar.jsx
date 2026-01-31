import { FileText, GraduationCap, Music, Search, Wrench, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategoryColor, searchAll } from '../data/searchData';

const categoryIcons = {
    Songs: FileText,
    Chords: Music,
    Scales: Music,
    Lessons: GraduationCap,
    Tools: Wrench,
};

export default function SearchBar({ className = '', onClose = null }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef(null);
    const containerRef = useRef(null);
    const navigate = useNavigate();

    // Search when query changes
    useEffect(() => {
        if (query.length >= 2) {
            const searchResults = searchAll(query);
            setResults(searchResults);
            setIsOpen(searchResults.length > 0);
            setSelectedIndex(-1);
        } else {
            setResults([]);
            setIsOpen(false);
        }
    }, [query]);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = (e) => {
        if (!isOpen) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev => Math.max(prev - 1, -1));
                break;
            case 'Enter':
                e.preventDefault();
                if (selectedIndex >= 0 && results[selectedIndex]) {
                    handleSelect(results[selectedIndex]);
                }
                break;
            case 'Escape':
                setIsOpen(false);
                setQuery('');
                break;
        }
    };

    // Handle result selection
    const handleSelect = (result) => {
        navigate(result.path);
        setQuery('');
        setIsOpen(false);
        if (onClose) onClose();
    };

    // Clear search
    const handleClear = () => {
        setQuery('');
        setResults([]);
        setIsOpen(false);
        inputRef.current?.focus();
    };

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onFocus={() => query.length >= 2 && results.length > 0 && setIsOpen(true)}
                    placeholder="Search songs, chords, lessons…"
                    className="w-full pl-10 pr-10 py-2 bg-slate-800/50 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                />
                {query && (
                    <button
                        onClick={handleClear}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            {/* Results Dropdown */}
            {isOpen && results.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {results.map((result, index) => {
                        const Icon = categoryIcons[result.category] || Music;
                        const colorClass = getCategoryColor(result.category);

                        return (
                            <button
                                key={`${result.category}-${result.name}-${index}`}
                                onClick={() => handleSelect(result)}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${index === selectedIndex
                                        ? 'bg-slate-700'
                                        : 'hover:bg-slate-700/50'
                                    }`}
                            >
                                <Icon className={`w-4 h-4 ${colorClass} shrink-0`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-white truncate">{result.name}</p>
                                    {result.artist && (
                                        <p className="text-xs text-slate-500 truncate">{result.artist}</p>
                                    )}
                                </div>
                                <span className={`text-xs ${colorClass} shrink-0`}>
                                    {result.category}
                                </span>
                            </button>
                        );
                    })}

                    {/* Search hint */}
                    <div className="px-4 py-2 border-t border-slate-700 bg-slate-800/50">
                        <p className="text-xs text-slate-500">
                            Press <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-slate-400">↵</kbd> to select,
                            <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-slate-400 ml-1">↑↓</kbd> to navigate
                        </p>
                    </div>
                </div>
            )}

            {/* No results message */}
            {isOpen && query.length >= 2 && results.length === 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-4 z-50">
                    <p className="text-sm text-slate-400 text-center">
                        No results found for "{query}"
                    </p>
                </div>
            )}
        </div>
    );
}
