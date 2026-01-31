import {
    BookOpen,
    ChevronDown,
    Guitar,
    Layers,
    LogOut,
    Menu,
    Music,
    Search,
    Settings,
    Sparkles,
    Target,
    User,
    X,
    Zap
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import SearchBar from './SearchBar';

const navItems = [
    {
        name: 'Workspace',
        path: '/workspace',
        icon: Layers,
        color: 'from-orange-400 to-pink-400'
    },
    {
        name: 'Library',
        path: '/library',
        icon: BookOpen,
        color: 'from-purple-400 to-blue-400'
    },
    {
        name: 'Chords',
        path: '/chords',
        icon: Music,
        color: 'from-green-400 to-teal-400',
        dropdown: [
            { name: 'Overview', path: '/chords' },
            { name: 'Fretboard Explorer', path: '/chords/fretboard' },
        ]
    },
    {
        name: 'Practice',
        path: '/practice-tools',
        icon: Zap,
        color: 'from-yellow-400 to-orange-400',
        dropdown: [
            { name: 'Practice Session', path: '/practice-session' },
            { name: 'Metronome', path: '/practice-tools/metronome' },
            { name: 'Blues-Rock Generator', path: '/blues-rock-generator' },
            { name: 'All Tools', path: '/practice-tools' },
        ]
    },
    {
        name: 'Lessons',
        path: '/lessons',
        icon: Sparkles,
        color: 'from-pink-400 to-rose-400'
    },
    {
        name: 'AI Coach',
        path: '/ai-coach',
        icon: Sparkles,
        color: 'from-cyan-400 to-blue-400'
    },
];

const profileMenuItems = [
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'My Learning Plan', path: '/learning-plan', icon: Target },
];

export default function NavbarEnhanced() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const profileRef = useRef(null);
    const dropdownRefs = useRef({});

    // Track scroll for navbar styling
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            setTimeout(() => {
                if (profileRef.current && !profileRef.current.contains(event.target)) {
                    setProfileDropdownOpen(false);
                }

                let clickedInsideAnyDropdown = false;
                Object.keys(dropdownRefs.current).forEach(key => {
                    if (dropdownRefs.current[key] && dropdownRefs.current[key].contains(event.target)) {
                        clickedInsideAnyDropdown = true;
                    }
                });

                if (!clickedInsideAnyDropdown) {
                    setActiveDropdown(null);
                }
            }, 0);
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const isActivePath = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'h-16 bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-slate-800/50'
                    : 'h-20 bg-gradient-to-b from-slate-900/90 to-slate-900/70 backdrop-blur-md'
                }`}>
                <div className="h-full max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">

                    {/* Left: Logo + Nav Items */}
                    <div className="flex items-center gap-8">
                        {/* Logo */}
                        <Link
                            to="/"
                            className="flex items-center gap-2.5 group"
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                                <div className="relative bg-gradient-to-r from-orange-500 to-pink-500 p-2 rounded-xl">
                                    <Guitar className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <span className="hidden sm:inline text-xl font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                                FretCoach
                            </span>
                        </Link>

                        {/* Desktop Nav Items */}
                        <div className="hidden lg:flex items-center gap-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.name}
                                        className="relative"
                                        ref={el => item.dropdown && (dropdownRefs.current[item.name] = el)}
                                    >
                                        {item.dropdown ? (
                                            <>
                                                <button
                                                    onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${isActivePath(item.path)
                                                            ? 'text-white bg-gradient-to-r ' + item.color + ' shadow-lg'
                                                            : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                                                        }`}
                                                >
                                                    <Icon className="w-4 h-4" />
                                                    {item.name}
                                                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''
                                                        }`} />
                                                </button>

                                                {/* Dropdown Menu */}
                                                {activeDropdown === item.name && (
                                                    <div className="absolute top-full left-0 mt-2 w-56 glass rounded-2xl shadow-2xl py-2 animate-fadeIn">
                                                        {item.dropdown.map((subItem) => (
                                                            <Link
                                                                key={subItem.name}
                                                                to={subItem.path}
                                                                onClick={() => setActiveDropdown(null)}
                                                                className={`block px-4 py-2.5 text-sm transition-all duration-200 hover:pl-6 ${location.pathname === subItem.path
                                                                        ? 'text-orange-400 bg-orange-500/10 border-l-2 border-orange-400'
                                                                        : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                                                                    }`}
                                                            >
                                                                {subItem.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <NavLink
                                                to={item.path}
                                                className={({ isActive }) => `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${isActive
                                                        ? 'text-white bg-gradient-to-r ' + item.color + ' shadow-lg'
                                                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                                                    }`}
                                            >
                                                <Icon className="w-4 h-4" />
                                                {item.name}
                                            </NavLink>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Center: Search Bar */}
                    <div className="flex-1 max-w-md hidden md:block">
                        <SearchBar />
                    </div>

                    {/* Right: Profile Widget */}
                    <div className="flex items-center gap-3">
                        {/* Mobile Search Button */}
                        <button
                            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                            className="md:hidden p-2.5 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-all duration-200"
                        >
                            <Search className="w-5 h-5" />
                        </button>

                        {/* Profile Dropdown */}
                        <div className="relative" ref={profileRef}>
                            <button
                                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl hover:bg-slate-800/80 transition-all duration-200 group"
                            >
                                {/* Avatar */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full blur opacity-60 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-sm font-bold">
                                        D
                                    </div>
                                </div>
                                {/* Username */}
                                <span className="hidden sm:inline text-sm text-slate-300 font-medium group-hover:text-white transition-colors">
                                    davidn
                                </span>
                                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180' : ''
                                    }`} />
                            </button>

                            {/* Profile Dropdown Menu */}
                            {profileDropdownOpen && (
                                <div className="absolute top-full right-0 mt-2 w-64 glass rounded-2xl shadow-2xl py-2 animate-fadeIn">
                                    {/* User Info Header */}
                                    <div className="px-4 py-3 border-b border-slate-700/50">
                                        <p className="text-sm font-semibold text-white">davidn</p>
                                        <p className="text-xs text-slate-400">david@example.com</p>
                                    </div>

                                    {/* Menu Items */}
                                    <div className="py-2">
                                        {profileMenuItems.map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.name}
                                                    to={item.path}
                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200 hover:pl-6"
                                                >
                                                    <Icon className="w-4 h-4" />
                                                    {item.name}
                                                </Link>
                                            );
                                        })}
                                    </div>

                                    {/* Logout */}
                                    <div className="border-t border-slate-700/50 pt-2">
                                        <button
                                            onClick={() => alert('Logout clicked')}
                                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-slate-300 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 hover:pl-6"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Log out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="lg:hidden p-2.5 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-all duration-200"
                        >
                            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Search Overlay */}
            {mobileSearchOpen && (
                <div className="md:hidden fixed top-16 left-0 right-0 z-40 glass-dark p-4 animate-slideIn">
                    <SearchBar onClose={() => setMobileSearchOpen(false)} />
                </div>
            )}

            {/* Mobile Menu Drawer */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-40 pt-16">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
                    <div className="relative glass-dark h-full overflow-y-auto animate-slideIn">
                        <div className="py-4">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div key={item.name}>
                                        {item.dropdown ? (
                                            <>
                                                <button
                                                    onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                                                    className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium transition-all duration-200 ${isActivePath(item.path)
                                                            ? 'text-orange-400 bg-orange-500/10'
                                                            : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Icon className="w-5 h-5" />
                                                        {item.name}
                                                    </div>
                                                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''
                                                        }`} />
                                                </button>

                                                {activeDropdown === item.name && (
                                                    <div className="bg-slate-800/30 py-1">
                                                        {item.dropdown.map((subItem) => (
                                                            <Link
                                                                key={subItem.name}
                                                                to={subItem.path}
                                                                onClick={() => {
                                                                    setActiveDropdown(null);
                                                                    setMobileMenuOpen(false);
                                                                }}
                                                                className={`block px-12 py-2.5 text-sm transition-all duration-200 ${location.pathname === subItem.path
                                                                        ? 'text-orange-400 bg-orange-500/10'
                                                                        : 'text-slate-400 hover:text-white'
                                                                    }`}
                                                            >
                                                                {subItem.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <NavLink
                                                to={item.path}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                                        ? 'text-orange-400 bg-orange-500/10'
                                                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                                                    }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                                {item.name}
                                            </NavLink>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
