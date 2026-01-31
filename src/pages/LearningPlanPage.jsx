import {
    BookOpen,
    CheckCircle2,
    ChevronRight,
    Circle,
    Clock,
    Flame,
    Guitar,
    Music,
    Settings,
    Sparkles,
    Target
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// Generate learning modules based on user preferences
function generateLearningPath(preferences) {
    const modules = [];

    // Base modules based on skill level
    const skillModules = {
        beginner: [
            { id: 1, title: 'Guitar Basics', description: 'Holding the guitar, posture, and hand position', duration: '15 min', type: 'lesson' },
            { id: 2, title: 'Your First Chords', description: 'Learn Em, Am, and C chords', duration: '20 min', type: 'lesson' },
            { id: 3, title: 'Basic Strumming', description: 'Down strums and simple patterns', duration: '15 min', type: 'lesson' },
        ],
        intermediate: [
            { id: 1, title: 'Barre Chord Foundations', description: 'F and Bm chord shapes', duration: '25 min', type: 'lesson' },
            { id: 2, title: 'Pentatonic Scale Mastery', description: 'All 5 positions of the minor pentatonic', duration: '30 min', type: 'lesson' },
        ],
        advanced: [
            { id: 1, title: 'Modal Interchange', description: 'Borrowing chords from parallel modes', duration: '35 min', type: 'lesson' },
            { id: 2, title: 'Advanced Techniques', description: 'Sweep picking and tapping', duration: '40 min', type: 'lesson' },
        ],
        expert: [
            { id: 1, title: 'Jazz Chord Voicings', description: 'Extended and altered chords', duration: '45 min', type: 'lesson' },
            { id: 2, title: 'Composition Techniques', description: 'Writing memorable progressions', duration: '40 min', type: 'lesson' },
        ],
    };

    // Add skill-based modules
    const skill = preferences?.skill || 'beginner';
    modules.push(...(skillModules[skill] || skillModules.beginner));

    // Add focus-specific modules
    if (preferences?.focus === 'scales') {
        modules.push({ id: modules.length + 1, title: 'Scale Explorer', description: 'Interactive fretboard practice', duration: '20 min', type: 'practice', path: '/chords/fretboard' });
    } else if (preferences?.focus === 'chords') {
        modules.push({ id: modules.length + 1, title: 'Chord Transitions', description: 'Smooth chord changes', duration: '15 min', type: 'practice' });
    } else if (preferences?.focus === 'rhythm') {
        modules.push({ id: modules.length + 1, title: 'Rhythm Training', description: 'Practice with the metronome', duration: '10 min', type: 'practice', path: '/practice-tools/metronome' });
    }

    // Add genre-specific content
    const genres = preferences?.genres || [];
    if (genres.includes('blues')) {
        modules.push({ id: modules.length + 1, title: 'Blues Essentials', description: '12-bar blues and blue notes', duration: '25 min', type: 'lesson' });
    }
    if (genres.includes('rock')) {
        modules.push({ id: modules.length + 1, title: 'Rock Riffs 101', description: 'Classic rock guitar riffs', duration: '20 min', type: 'lesson' });
    }

    return modules;
}

export default function LearningPlanPage() {
    const [preferences, setPreferences] = useState(null);
    const [completedModules, setCompletedModules] = useState([]);
    const [streak, setStreak] = useState(3); // Mock streak

    useEffect(() => {
        // Load preferences from localStorage
        const saved = localStorage.getItem('fretcoach_onboarding');
        if (saved) {
            setPreferences(JSON.parse(saved));
        }

        // Load completed modules
        const completed = localStorage.getItem('fretcoach_completed_modules');
        if (completed) {
            setCompletedModules(JSON.parse(completed));
        }
    }, []);

    const modules = generateLearningPath(preferences);
    const completedCount = completedModules.length;
    const totalCount = modules.length;
    const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    const toggleModule = (moduleId) => {
        let updated;
        if (completedModules.includes(moduleId)) {
            updated = completedModules.filter(id => id !== moduleId);
        } else {
            updated = [...completedModules, moduleId];
        }
        setCompletedModules(updated);
        localStorage.setItem('fretcoach_completed_modules', JSON.stringify(updated));
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'practice': return Guitar;
            case 'lesson': return BookOpen;
            default: return Music;
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Target className="w-8 h-8 text-indigo-400" />
                            My Learning Plan
                        </h1>
                        <p className="text-slate-400 mt-1">
                            {preferences
                                ? 'Your personalized guitar learning roadmap'
                                : 'Complete the survey to get personalized recommendations'
                            }
                        </p>
                    </div>

                    <Link
                        to="/onboarding"
                        className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
                    >
                        <Settings className="w-4 h-4" />
                        Update Preferences
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                            <CheckCircle2 className="w-4 h-4" />
                            Completed
                        </div>
                        <p className="text-2xl font-bold text-white">{completedCount}/{totalCount}</p>
                    </div>

                    <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                            <Flame className="w-4 h-4 text-orange-400" />
                            Streak
                        </div>
                        <p className="text-2xl font-bold text-white">{streak} days</p>
                    </div>

                    <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                            <Clock className="w-4 h-4" />
                            Daily Goal
                        </div>
                        <p className="text-2xl font-bold text-white">{preferences?.time || '30min'}</p>
                    </div>

                    <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
                        <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                            <Target className="w-4 h-4" />
                            Focus
                        </div>
                        <p className="text-lg font-bold text-white capitalize">{preferences?.focus || 'Chords'}</p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 mb-8">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-white">Overall Progress</h3>
                        <span className="text-sm text-slate-400">{Math.round(progressPercent)}%</span>
                    </div>
                    <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </div>

                {/* No preferences prompt */}
                {!preferences && (
                    <div className="bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-2xl p-6 border border-orange-500/30 mb-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-orange-500/20 rounded-xl">
                                <Sparkles className="w-6 h-6 text-orange-400" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-white mb-1">Get Personalized Recommendations</h3>
                                <p className="text-slate-400 text-sm mb-3">
                                    Take a quick survey to help us create a learning path tailored to your goals and skill level.
                                </p>
                                <Link
                                    to="/onboarding"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                                >
                                    Start Survey
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Learning Modules */}
                <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white mb-4">Your Learning Path</h3>

                    {modules.map((module, index) => {
                        const isCompleted = completedModules.includes(module.id);
                        const TypeIcon = getTypeIcon(module.type);

                        return (
                            <div
                                key={module.id}
                                className={`bg-slate-800/50 rounded-xl p-4 border transition-all ${isCompleted
                                        ? 'border-green-500/30 bg-green-500/5'
                                        : 'border-slate-700/50 hover:border-slate-600'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    {/* Completion toggle */}
                                    <button
                                        onClick={() => toggleModule(module.id)}
                                        className="shrink-0"
                                    >
                                        {isCompleted ? (
                                            <CheckCircle2 className="w-6 h-6 text-green-500" />
                                        ) : (
                                            <Circle className="w-6 h-6 text-slate-500 hover:text-slate-400" />
                                        )}
                                    </button>

                                    {/* Module info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs px-2 py-0.5 bg-slate-700 text-slate-400 rounded-full capitalize">
                                                {module.type}
                                            </span>
                                            <span className="text-xs text-slate-500">{module.duration}</span>
                                        </div>
                                        <h4 className={`font-medium mt-1 ${isCompleted ? 'text-slate-400 line-through' : 'text-white'}`}>
                                            {module.title}
                                        </h4>
                                        <p className="text-sm text-slate-500">{module.description}</p>
                                    </div>

                                    {/* Action */}
                                    {module.path ? (
                                        <Link
                                            to={module.path}
                                            className="shrink-0 p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
                                        >
                                            <ChevronRight className="w-5 h-5 text-slate-300" />
                                        </Link>
                                    ) : (
                                        <div className="shrink-0 p-2 bg-slate-700/50 rounded-lg">
                                            <TypeIcon className="w-5 h-5 text-slate-500" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
