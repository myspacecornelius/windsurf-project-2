import {
    Check,
    ChevronLeft,
    ChevronRight,
    Clock,
    Guitar,
    Music,
    Sparkles,
    Target,
    Zap
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const STEPS = [
    {
        id: 'skill',
        title: 'What\'s your current skill level?',
        subtitle: 'This helps us tailor lessons to your experience',
        icon: Guitar,
        options: [
            { value: 'beginner', label: 'Beginner', description: 'Just starting out or learning basics' },
            { value: 'intermediate', label: 'Intermediate', description: 'Know basic chords, working on songs' },
            { value: 'advanced', label: 'Advanced', description: 'Comfortable with most techniques' },
            { value: 'expert', label: 'Expert', description: 'Looking to master advanced concepts' },
        ],
    },
    {
        id: 'goals',
        title: 'What are your musical goals?',
        subtitle: 'Select all that apply',
        icon: Target,
        multiple: true,
        options: [
            { value: 'play_songs', label: 'Play my favorite songs' },
            { value: 'write_music', label: 'Write my own music' },
            { value: 'improvise', label: 'Learn to improvise/jam' },
            { value: 'theory', label: 'Understand music theory' },
            { value: 'technique', label: 'Improve technique & speed' },
            { value: 'perform', label: 'Perform live or record' },
        ],
    },
    {
        id: 'genres',
        title: 'What genres interest you most?',
        subtitle: 'Select up to 3 genres',
        icon: Music,
        multiple: true,
        maxSelections: 3,
        options: [
            { value: 'rock', label: 'Rock' },
            { value: 'blues', label: 'Blues' },
            { value: 'pop', label: 'Pop' },
            { value: 'metal', label: 'Metal' },
            { value: 'jazz', label: 'Jazz' },
            { value: 'folk', label: 'Folk/Acoustic' },
            { value: 'country', label: 'Country' },
            { value: 'classical', label: 'Classical' },
            { value: 'funk', label: 'Funk/R&B' },
            { value: 'indie', label: 'Indie/Alternative' },
        ],
    },
    {
        id: 'time',
        title: 'How much time can you practice?',
        subtitle: 'Be realistic - consistency beats intensity',
        icon: Clock,
        options: [
            { value: '15min', label: '15 minutes/day', description: 'Quick daily sessions' },
            { value: '30min', label: '30 minutes/day', description: 'Solid practice routine' },
            { value: '1hour', label: '1 hour/day', description: 'Dedicated practice time' },
            { value: '2hours', label: '2+ hours/day', description: 'Intensive training' },
        ],
    },
    {
        id: 'focus',
        title: 'What would you like to focus on first?',
        subtitle: 'We\'ll prioritize this in your learning path',
        icon: Zap,
        options: [
            { value: 'chords', label: 'Chord shapes & transitions', description: 'Foundation for playing songs' },
            { value: 'scales', label: 'Scales & lead guitar', description: 'Soloing and improvisation' },
            { value: 'rhythm', label: 'Rhythm & strumming', description: 'Timing and groove' },
            { value: 'songs', label: 'Learning specific songs', description: 'Play along with favorites' },
            { value: 'theory', label: 'Music theory', description: 'Understanding the why' },
        ],
    },
];

export default function OnboardingSurvey({ onComplete }) {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const navigate = useNavigate();

    const step = STEPS[currentStep];
    const isLastStep = currentStep === STEPS.length - 1;
    const progress = ((currentStep + 1) / STEPS.length) * 100;

    const handleSelect = (value) => {
        if (step.multiple) {
            const current = answers[step.id] || [];
            const maxSelections = step.maxSelections || Infinity;

            if (current.includes(value)) {
                setAnswers({ ...answers, [step.id]: current.filter(v => v !== value) });
            } else if (current.length < maxSelections) {
                setAnswers({ ...answers, [step.id]: [...current, value] });
            }
        } else {
            setAnswers({ ...answers, [step.id]: value });
        }
    };

    const isSelected = (value) => {
        if (step.multiple) {
            return (answers[step.id] || []).includes(value);
        }
        return answers[step.id] === value;
    };

    const canProceed = () => {
        if (step.multiple) {
            return (answers[step.id] || []).length > 0;
        }
        return !!answers[step.id];
    };

    const handleNext = () => {
        if (isLastStep) {
            // Save to localStorage for now (would be sent to backend in production)
            localStorage.setItem('fretcoach_onboarding', JSON.stringify(answers));
            if (onComplete) {
                onComplete(answers);
            } else {
                navigate('/learning-plan');
            }
        } else {
            setCurrentStep(currentStep + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSkip = () => {
        localStorage.setItem('fretcoach_onboarding_skipped', 'true');
        if (onComplete) {
            onComplete(null);
        } else {
            navigate('/');
        }
    };

    const StepIcon = step.icon;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                {/* Progress bar */}
                <div className="mb-8">
                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                        <span>Step {currentStep + 1} of {STEPS.length}</span>
                        <button
                            onClick={handleSkip}
                            className="text-slate-500 hover:text-slate-300 transition-colors"
                        >
                            Skip for now
                        </button>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-orange-500 to-pink-500 transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Card */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex p-4 bg-orange-500/10 rounded-2xl mb-4">
                            <StepIcon className="w-8 h-8 text-orange-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">{step.title}</h2>
                        <p className="text-slate-400">{step.subtitle}</p>
                    </div>

                    {/* Options */}
                    <div className={`grid gap-3 mb-8 ${step.options.length > 6 ? 'grid-cols-2' : 'grid-cols-1'
                        }`}>
                        {step.options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => handleSelect(option.value)}
                                className={`p-4 rounded-xl border-2 text-left transition-all ${isSelected(option.value)
                                        ? 'border-orange-500 bg-orange-500/10'
                                        : 'border-slate-600 hover:border-slate-500 bg-slate-700/30'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected(option.value)
                                            ? 'border-orange-500 bg-orange-500'
                                            : 'border-slate-500'
                                        }`}>
                                        {isSelected(option.value) && (
                                            <Check className="w-3 h-3 text-white" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">{option.label}</p>
                                        {option.description && (
                                            <p className="text-sm text-slate-400">{option.description}</p>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between">
                        <button
                            onClick={handleBack}
                            disabled={currentStep === 0}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${currentStep === 0
                                    ? 'text-slate-600 cursor-not-allowed'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                                }`}
                        >
                            <ChevronLeft className="w-4 h-4" />
                            Back
                        </button>

                        <button
                            onClick={handleNext}
                            disabled={!canProceed()}
                            className={`flex items-center gap-2 px-6 py-2 rounded-xl font-medium transition-all ${canProceed()
                                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:shadow-lg hover:shadow-orange-500/25'
                                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                                }`}
                        >
                            {isLastStep ? (
                                <>
                                    <Sparkles className="w-4 h-4" />
                                    Create My Plan
                                </>
                            ) : (
                                <>
                                    Continue
                                    <ChevronRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Footer hint */}
                <p className="text-center text-slate-500 text-sm mt-6">
                    You can always update your preferences in Settings
                </p>
            </div>
        </div>
    );
}
