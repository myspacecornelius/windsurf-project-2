import {
    ChevronDown,
    Guitar,
    LogOut,
    Menu,
    Search,
    Settings,
    Target,
    User,
    X
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import SearchBar from './SearchBar';

const navItems = [
    { name: 'Workspace', path: '/workspace' },
    { name: 'Library', path: '/library' },
    {
        name: 'Chords',
        path: '/chords',
        dropdown: [
            { name: 'Overview', path: '/chords' },
            { name: 'Fretboard Explorer', path: '/chords/fretboard' },
        ]
    },
    {
        name: 'Practice',
        path: '/practice-tools',
        dropdown: [
            { name: 'Practice Session', path: '/practice-session' },
            { name: 'Metronome', path: '/practice-tools/metronome' },
            { name: 'Blues-Rock Generator', path: '/blues-rock-generator' },
            { name: 'All Tools', path: '/practice-tools' },
        ]
    },
    { name: 'Lessons', path: '/lessons' },
    { name: 'AI Coach', path: '/ai-coach' },
];

const profileMenuItems = [
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'My Learning Plan', path: '/learning-plan', icon: Target },
];

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const location = useLocation();

    const profileRef = useRef(null);
    const dropdownRefs = useRef({});

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            // Use setTimeout to let the click event complete first
            setTimeout(() => {
                if (profileRef.current && !profileRef.current.contains(event.target)) {
                    setProfileDropdownOpen(false);
                }

                // Check if click is outside all dropdown refs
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
        <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
            <div className="h-full max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">

                {/* Left: Logo + Nav Items */}
                <div className="flex items-center gap-8">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-white font-bold text-xl hover:text-orange-400 transition-colors shrink-0"
                    >
                        <Guitar className="w-7 h-7 text-orange-500" />
                        <span className="hidden sm:inline">FretCoach</span>
                    </Link>

                    {/* Desktop Nav Items */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => (
                            <div
                                key={item.name}
                                className="relative"
                                ref={el => item.dropdown && (dropdownRefs.current[item.name] = el)}
                            >
                                {item.dropdown ? (
                                    <>
                                        <button
                                            onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                                            className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActivePath(item.path)
                                                ? 'text-orange-400 bg-orange-500/10'
                                                : 'text-slate-300 hover:text-white hover:bg-slate-800'
                                                }`}
                                        >
                                            {item.name}
                                            <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                                        </button>

                                        {/* Dropdown Menu */}
                                        {activeDropdown === item.name && (
                                            <div className="absolute top-full left-0 mt-1 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                                {item.dropdown.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        to={subItem.path}
                                                        onClick={() => setActiveDropdown(null)}
                                                        className={`block px-4 py-2 text-sm transition-colors ${location.pathname === subItem.path
                                                            ? 'text-orange-400 bg-orange-500/10'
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
                                        className={({ isActive }) => `px-3 py-2 rounded-lg text-sm font-medium transition-all ${isActive
                                            ? 'text-orange-400 bg-orange-500/10'
                                            : 'text-slate-300 hover:text-white hover:bg-slate-800'
                                            }`}
                                    >
                                        {item.name}
                                    </NavLink>
                                )}
                            </div>
                        ))}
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
                        className="md:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        <Search className="w-5 h-5" />
                    </button>

                    {/* Profile Dropdown */}
                    <div className="relative" ref={profileRef}>
                        <button
                            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                            className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-slate-800 transition-colors"
                        >
                            {/* Avatar */}
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-sm font-semibold">
                                D
                            </div>
                            {/* Username - hidden on small screens */}
                            <span className="hidden sm:inline text-sm text-slate-300 font-medium">davidn</span>
                            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {/* Profile Dropdown Menu */}
                        {profileDropdownOpen && (
                            <div className="absolute top-full right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-xl py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                {/* User Info Header */}
                                <div className="px-4 py-3 border-b border-slate-700">
                                    <p className="text-sm font-medium text-white">davidn</p>
                                    <p className="text-xs text-slate-500">david@example.com</p>
                                </div>

                                {/* Menu Items */}
                                <div className="py-2">
                                    {profileMenuItems.map((item) => (
                                        <Link
                                            key={item.name}
                                            to={item.path}
                                            className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
                                        >
                                            <item.icon className="w-4 h-4" />
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>

                                {/* Logout */}
                                <div className="border-t border-slate-700 pt-2">
                                    <button
                                        onClick={() => alert('Logout clicked (placeholder)')}
                                        className="flex items-center gap-3 w-full px-4 py-2 text-sm text-slate-300 hover:text-red-400 hover:bg-slate-700/50 transition-colors"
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
                        className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Search Overlay */}
            {mobileSearchOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-slate-900/98 backdrop-blur-md border-b border-slate-800 shadow-xl p-4 animate-in slide-in-from-top-2 duration-200">
                    <SearchBar onClose={() => setMobileSearchOpen(false)} />
                </div>
            )}

            {/* Mobile Menu Drawer */}
            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-16 left-0 right-0 bg-slate-900/98 backdrop-blur-md border-b border-slate-800 shadow-xl animate-in slide-in-from-top-2 duration-200">

                    {/* Mobile Nav Items */}
                    <div className="py-2">
                        {navItems.map((item) => (
                            <div key={item.name}>
                                {item.dropdown ? (
                                    <>
                                        <button
                                            onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                                            className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium transition-colors ${isActivePath(item.path)
                                                ? 'text-orange-400 bg-orange-500/10'
                                                : 'text-slate-300 hover:text-white hover:bg-slate-800'
                                                }`}
                                        >
                                            {item.name}
                                            <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                                        </button>

                                        {activeDropdown === item.name && (
                                            <div className="bg-slate-800/50 py-1">
                                                {item.dropdown.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        to={subItem.path}
                                                        onClick={() => {
                                                            setActiveDropdown(null);
                                                            setMobileMenuOpen(false);
                                                        }}
                                                        className={`block px-8 py-2.5 text-sm transition-colors ${location.pathname === subItem.path
                                                            ? 'text-orange-400'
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
                                        className={({ isActive }) => `block px-4 py-3 text-sm font-medium transition-colors ${isActive
                                            ? 'text-orange-400 bg-orange-500/10'
                                            : 'text-slate-300 hover:text-white hover:bg-slate-800'
                                            }`}
                                    >
                                        {item.name}
                                    </NavLink>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
